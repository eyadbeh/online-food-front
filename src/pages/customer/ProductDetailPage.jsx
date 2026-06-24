import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import {
  Box, Container, Typography, Button, Card, CardMedia, TextField,
  Grid, Rating, Stack, Chip, IconButton, Avatar, Divider,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { fetchProductById } from '../../store/productsSlice'
import { fetchReviews, createReview } from '../../store/reviewsSlice'
import { addToCart } from '../../store/cartSlice'
import { addToWishlist, removeFromWishlist, fetchWishlist } from '../../store/wishlistSlice'
import Loading from '../../components/common/Loading'
import EmptyState from '../../components/common/EmptyState'
import ErrorState from '../../components/common/ErrorState'

export default function ProductDetailPage() {
  const { t, i18n } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { id } = useParams()

  const { selectedProduct: product, loading: prodLoading, error: prodError } = useSelector((state) => state.products)
  const { items: reviews, loading: revLoading, error: revError } = useSelector((state) => state.reviews)
  const { products: wishlist } = useSelector((state) => state.wishlist)
  const { isAuthenticated } = useSelector((state) => state.auth)

  const [quantity, setQuantity] = useState(1)
  const [addingToCart, setAddingToCart] = useState(false)

  const isInWishlist = Array.isArray(wishlist) && wishlist.some(
    (item) => (item._id || item.product?._id || item.product?.id || item.id) === id
  )

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { rating: 5, comment: '' },
  })

  useEffect(() => {
    dispatch(fetchProductById(id))
    dispatch(fetchReviews({ product: id }))
    if (isAuthenticated) {
      dispatch(fetchWishlist())
    }
  }, [dispatch, id, isAuthenticated])

  const handleAddToCart = async () => {
    setAddingToCart(true)
    await dispatch(addToCart({ productId: id, quantity }))
    setAddingToCart(false)
  }

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(id))
    } else {
      dispatch(addToWishlist(id))
    }
  }

  const onSubmitReview = async (data) => {
    await dispatch(createReview({ product: id, ...data }))
    reset({ rating: 5, comment: '' })
  }

  const getLocalized = (obj) => {
    if (!obj) return ''
    return obj[i18n.language] || obj.en || ''
  }

  if (prodLoading) return <Loading />
  if (prodError) return <ErrorState message={prodError} onRetry={() => dispatch(fetchProductById(id))} />
  if (!product) return <EmptyState message={t('common.noData')} />

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        {t('common.back')}
      </Button>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 6 }}>
          {product.image ? (
            <CardMedia
              component="img"
              image={product.image}
              alt={getLocalized(product.name)}
              sx={{ borderRadius: 2, width: '100%', maxHeight: 400, objectFit: 'cover' }}
            />
          ) : (
            <Box sx={{ height: 300, bgcolor: 'grey.200', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography color="text.secondary">{t('common.noData')}</Typography>
            </Box>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            {getLocalized(product.name)}
          </Typography>

          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            {product.rating && (
              <>
                <Rating value={product.rating} readOnly precision={0.5} />
                <Typography variant="body2" color="text.secondary">
                  {product.rating}
                </Typography>
              </>
            )}
          </Stack>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {getLocalized(product.description)}
          </Typography>

          <Stack direction="row" spacing={2} alignItems="baseline" sx={{ mb: 3 }}>
            {product.discountedPrice ? (
              <>
                <Typography variant="h4" color="primary" fontWeight={700}>
                  ${product.discountedPrice}
                </Typography>
                <Typography variant="h6" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                  ${product.price}
                </Typography>
              </>
            ) : (
              <Typography variant="h4" color="primary" fontWeight={700}>
                ${product.price}
              </Typography>
            )}
          </Stack>

          <Chip
            label={product.inStock ? t('product.inStock') : t('product.outOfStock')}
            color={product.inStock ? 'success' : 'error'}
            size="small"
            sx={{ mb: 3 }}
          />

          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
            <Typography>{t('product.quantity')}:</Typography>
            <IconButton
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <RemoveIcon />
            </IconButton>
            <Typography variant="h6" sx={{ minWidth: 40, textAlign: 'center' }}>
              {quantity}
            </Typography>
            <IconButton
              onClick={() => setQuantity(Math.min(20, quantity + 1))}
              disabled={quantity >= 20}
            >
              <AddIcon />
            </IconButton>
          </Stack>

          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              size="large"
              onClick={handleAddToCart}
              disabled={addingToCart || !product.inStock}
            >
              {t('menu.addToCart')}
            </Button>
            <IconButton
              onClick={handleToggleWishlist}
              color="primary"
              disabled={!isAuthenticated}
            >
              {isInWishlist ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
            </IconButton>
          </Stack>
        </Grid>
      </Grid>

      <Divider sx={{ my: 6 }} />

      <Typography variant="h5" gutterBottom>{t('product.reviews')}</Typography>

      {revLoading && <Loading />}
      {revError && <ErrorState message={revError} onRetry={() => dispatch(fetchReviews({ product: id }))} />}

      {!revLoading && !revError && reviews.length === 0 && (
        <EmptyState message={t('product.noReviews')} />
      )}

      {!revLoading && !revError && reviews.length > 0 && (
        <Stack spacing={2} sx={{ mb: 4 }}>
          {reviews.map((review) => (
            <Card key={review._id || review.id} sx={{ p: 2 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar>{review.user?.firstName?.[0] || 'U'}</Avatar>
                <Box>
                  <Typography variant="subtitle2">
                    {review.user?.firstName} {review.user?.lastName}
                  </Typography>
                  <Rating value={review.rating} readOnly size="small" />
                </Box>
              </Stack>
              {review.comment && (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {review.comment}
                </Typography>
              )}
            </Card>
          ))}
        </Stack>
      )}

      {isAuthenticated && (
        <Box sx={{ maxWidth: 500 }}>
          <Typography variant="h6" gutterBottom>{t('product.addReview')}</Typography>
          <form onSubmit={handleSubmit(onSubmitReview)}>
            <Box sx={{ mb: 2 }}>
              <Typography component="legend">{t('product.rating')}</Typography>
              <Rating
                name="rating"
                defaultValue={5}
                {...register('rating', { valueAsNumber: true })}
              />
            </Box>
            <TextField
              fullWidth
              multiline
              rows={3}
              label={t('product.comment')}
              {...register('comment', { required: true })}
              error={!!errors.comment}
              helperText={errors.comment ? t('common.error') : ''}
              sx={{ mb: 2 }}
            />
            <Button type="submit" variant="contained">
              {t('product.submit')}
            </Button>
          </form>
        </Box>
      )}
    </Container>
  )
}
