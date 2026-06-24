import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Box, Container, Typography, Button, Card, CardMedia,
  Grid, IconButton, Stack, Divider, TextField,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import DeleteIcon from '@mui/icons-material/Delete'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { fetchCart, updateCartItem, removeCartItem } from '../../store/cartSlice'
import Loading from '../../components/common/Loading'
import EmptyState from '../../components/common/EmptyState'
import ErrorState from '../../components/common/ErrorState'
import ConfirmDialog from '../../components/common/ConfirmDialog'

export default function CartPage() {
  const { t, i18n } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { items: cartItems, subtotal, loading, error } = useSelector((state) => state.cart)

  const [deleteTarget, setDeleteTarget] = useState(null)
  const [updatingItems, setUpdatingItems] = useState({})

  useEffect(() => {
    dispatch(fetchCart())
  }, [dispatch])

  const deliveryFee = subtotal >= 50 ? 0 : 5.99
  const total = subtotal + deliveryFee

  const getLocalized = (obj) => {
    if (!obj) return ''
    return obj[i18n.language] || obj.en || ''
  }

  const getProductId = (item) => item.product?._id || item.product?.id || item.productId
  const getProductImage = (item) => item.product?.image || item.image || ''
  const getProductName = (item) => item.product?.name || item.name || {}
  const getUnitPrice = (item) => item.product?.discountedPrice || item.product?.price || item.price || 0

  const handleUpdateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return
    setUpdatingItems((prev) => ({ ...prev, [productId]: true }))
    await dispatch(updateCartItem({ productId, data: { quantity: newQuantity } }))
    setUpdatingItems((prev) => ({ ...prev, [productId]: false }))
  }

  const handleRemove = async () => {
    if (!deleteTarget) return
    await dispatch(removeCartItem(deleteTarget))
    setDeleteTarget(null)
  }

  if (loading && cartItems.length === 0) return <Loading />
  if (error) return <ErrorState message={error} onRetry={() => dispatch(fetchCart())} />

  if (!loading && cartItems.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <EmptyState message={t('cart.empty')} />
        <Box display="flex" justifyContent="center" sx={{ mt: 2 }}>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/menu')}
            endIcon={<ArrowForwardIcon />}
          >
            {t('cart.startShopping')}
          </Button>
        </Box>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>{t('cart.title')}</Typography>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={2}>
            {cartItems.map((item) => {
              const productId = getProductId(item)
              const image = getProductImage(item)
              const name = getProductName(item)
              const unitPrice = getUnitPrice(item)
              const qty = item.quantity || 1
              const isUpdating = updatingItems[productId]

              return (
                <Card key={productId} sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
                  {image && (
                    <CardMedia
                      component="img"
                      image={image}
                      alt={getLocalized(name)}
                      sx={{ width: 100, height: 100, borderRadius: 1, mr: 2, objectFit: 'cover' }}
                    />
                  )}
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6">{getLocalized(name)}</Typography>
                    <Typography variant="body2" color="primary" fontWeight={600}>
                      ${unitPrice.toFixed(2)}
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mr: 2 }}>
                    <IconButton
                      size="small"
                      onClick={() => handleUpdateQuantity(productId, qty - 1)}
                      disabled={qty <= 1 || isUpdating}
                    >
                      <RemoveIcon />
                    </IconButton>
                    <TextField
                      value={qty}
                      size="small"
                      sx={{ width: 60, '& input': { textAlign: 'center' } }}
                      InputProps={{ readOnly: true }}
                    />
                    <IconButton
                      size="small"
                      onClick={() => handleUpdateQuantity(productId, qty + 1)}
                      disabled={isUpdating}
                    >
                      <AddIcon />
                    </IconButton>
                  </Stack>

                  <Typography variant="h6" sx={{ minWidth: 80, textAlign: 'right' }}>
                    ${(unitPrice * qty).toFixed(2)}
                  </Typography>

                  <IconButton
                    color="error"
                    onClick={() => setDeleteTarget(productId)}
                    sx={{ ml: 1 }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Card>
              )
            })}
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>{t('cart.title')}</Typography>
            <Divider sx={{ mb: 2 }} />

            <Stack spacing={2}>
              <Stack direction="row" justifyContent="space-between">
                <Typography>{t('cart.subtotal')}</Typography>
                <Typography fontWeight={600}>${subtotal.toFixed(2)}</Typography>
              </Stack>

              <Stack direction="row" justifyContent="space-between">
                <Typography>{t('cart.deliveryFee')}</Typography>
                <Typography fontWeight={600}>
                  {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                </Typography>
              </Stack>

              <Divider />

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="h6">{t('cart.total')}</Typography>
                <Typography variant="h6" color="primary" fontWeight={700}>
                  ${total.toFixed(2)}
                </Typography>
              </Stack>

              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={() => navigate('/checkout')}
                endIcon={<ArrowForwardIcon />}
              >
                {t('cart.checkout')}
              </Button>
            </Stack>
          </Card>
        </Grid>
      </Grid>

      <ConfirmDialog
        open={!!deleteTarget}
        title={t('common.confirm')}
        message={t('cart.remove')}
        onConfirm={handleRemove}
        onCancel={() => setDeleteTarget(null)}
      />
    </Container>
  )
}
