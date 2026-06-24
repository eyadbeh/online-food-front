import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Box, Container, Typography, Button, Card, CardMedia, CardContent,
  CardActionArea, Grid, Stack,
} from '@mui/material'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { fetchCategories } from '../../store/categoriesSlice'
import { fetchProducts } from '../../store/productsSlice'
import { addToCart } from '../../store/cartSlice'
import Loading from '../../components/common/Loading'
import EmptyState from '../../components/common/EmptyState'
import ErrorState from '../../components/common/ErrorState'

const whyChooseUsItems = [
  { icon: <ShoppingBagIcon sx={{ fontSize: 48 }} />, key: 'freshIngredients' },
  { icon: <LocalShippingIcon sx={{ fontSize: 48 }} />, key: 'fastDelivery' },
  { icon: <AttachMoneyIcon sx={{ fontSize: 48 }} />, key: 'bestPrice' },
]

export default function HomePage() {
  const { t, i18n } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { items: categories, loading: catLoading, error: catError } = useSelector((state) => state.categories)
  const { items: products, loading: prodLoading, error: prodError } = useSelector((state) => state.products)

  useEffect(() => {
    dispatch(fetchCategories())
    dispatch(fetchProducts({ featured: true }))
  }, [dispatch])

  const handleAddToCart = (productId) => {
    dispatch(addToCart({ productId, quantity: 1 }))
  }

  const getLocalized = (obj) => {
    if (!obj) return ''
    return obj[i18n.language] || obj.en || ''
  }

  return (
    <Box>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" component="h1" fontWeight={700} gutterBottom>
            {t('home.heroTitle')}
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            {t('home.heroSubtitle')}
          </Typography>
          <Button
            variant="contained"
            size="large"
            color="secondary"
            onClick={() => navigate('/menu')}
            endIcon={<ArrowForwardIcon />}
          >
            {t('home.exploreMenu')}
          </Button>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" gutterBottom>
          {t('home.categories')}
        </Typography>
        {catLoading && <Loading />}
        {catError && <ErrorState message={catError} onRetry={() => dispatch(fetchCategories())} />}
        {!catLoading && !catError && categories.length === 0 && (
          <EmptyState message={t('common.noData')} />
        )}
        {!catLoading && !catError && categories.length > 0 && (
          <Stack direction="row" spacing={2} sx={{ overflowX: 'auto', pb: 2, mb: 6 }}>
            {categories.map((cat) => (
              <Card
                key={cat._id || cat.id}
                sx={{ minWidth: 160, flexShrink: 0, cursor: 'pointer' }}
                onClick={() => navigate(`/menu?category=${cat._id || cat.id}`)}
              >
                <CardActionArea>
                  {cat.image && (
                    <CardMedia
                      component="img"
                      height="100"
                      image={cat.image}
                      alt={getLocalized(cat.name)}
                    />
                  )}
                  <CardContent>
                    <Typography variant="subtitle2" align="center">
                      {getLocalized(cat.name)}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            ))}
          </Stack>
        )}

        <Typography variant="h4" gutterBottom>
          {t('home.featured')}
        </Typography>
        {prodLoading && <Loading />}
        {prodError && <ErrorState message={prodError} onRetry={() => dispatch(fetchProducts({ featured: true }))} />}
        {!prodLoading && !prodError && products.length === 0 && (
          <EmptyState message={t('common.noData')} />
        )}
        {!prodLoading && !prodError && products.length > 0 && (
          <Grid container spacing={3} sx={{ mb: 6 }}>
            {products.map((product) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={product._id || product.id}>
                <Card>
                  <CardActionArea onClick={() => navigate(`/products/${product._id || product.id}`)}>
                    {product.image && (
                      <CardMedia
                        component="img"
                        height="180"
                        image={product.image}
                        alt={getLocalized(product.name)}
                      />
                    )}
                    <CardContent>
                      <Typography variant="h6" noWrap>
                        {getLocalized(product.name)}
                      </Typography>
                      <Stack direction="row" spacing={1} alignItems="center">
                        {product.discountedPrice ? (
                          <>
                            <Typography variant="h6" color="primary" fontWeight={700}>
                              ${product.discountedPrice}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                              ${product.price}
                            </Typography>
                          </>
                        ) : (
                          <Typography variant="h6" color="primary" fontWeight={700}>
                            ${product.price}
                          </Typography>
                        )}
                      </Stack>
                    </CardContent>
                  </CardActionArea>
                  <CardContent sx={{ pt: 0 }}>
                    <Button
                      variant="contained"
                      fullWidth
                      onClick={() => handleAddToCart(product._id || product.id)}
                    >
                      {t('menu.addToCart')}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        <Typography variant="h4" gutterBottom>
          {t('home.whyChooseUs')}
        </Typography>
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {whyChooseUsItems.map((item) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.key}>
              <Card sx={{ textAlign: 'center', py: 4, px: 2 }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>{item.icon}</Box>
                <Typography variant="h6" gutterBottom>
                  {t(`home.${item.key}`)}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', py: 6, bgcolor: 'grey.100', borderRadius: 2 }}>
          <SmartToyIcon sx={{ fontSize: 56, color: 'primary.main', mb: 2 }} />
          <Typography variant="h5" gutterBottom>
            {t('home.aiAssistant')}
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/menu')}
            endIcon={<ArrowForwardIcon />}
          >
            {t('home.exploreMenu')}
          </Button>
        </Box>
      </Container>
    </Box>
  )
}
