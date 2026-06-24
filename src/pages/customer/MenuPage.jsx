import { useEffect, useState, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Box, Container, Typography, TextField, Chip, Select, MenuItem, FormControl,
  InputLabel, Grid, Card, CardActionArea, CardMedia, CardContent, CardActions, Button, Pagination,
  Rating, Stack,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { fetchCategories } from '../../store/categoriesSlice'
import { fetchProducts } from '../../store/productsSlice'
import { addToCart } from '../../store/cartSlice'
import Loading from '../../components/common/Loading'
import EmptyState from '../../components/common/EmptyState'
import ErrorState from '../../components/common/ErrorState'

const sortOptions = ['default', 'priceLow', 'priceHigh', 'rating', 'newest']

export default function MenuPage() {
  const { t, i18n } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const { items: categories, loading: catLoading } = useSelector((state) => state.categories)
  const { items: products, total, limit, loading: prodLoading, error: prodError } = useSelector((state) => state.products)

  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [debouncedSearch, setDebouncedSearch] = useState(search)
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')
  const [sort, setSort] = useState(searchParams.get('sort') || 'default')

  const totalPages = useMemo(() => Math.ceil(total / limit) || 1, [total, limit])
  const currentPage = useMemo(() => parseInt(searchParams.get('page'), 10) || 1, [searchParams])

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500)
    return () => clearTimeout(timer)
  }, [search])

  const sortMap = { priceLow: 'price', priceHigh: '-price', rating: '-averageRating', newest: '-createdAt' }

  useEffect(() => {
    const params = {}
    if (debouncedSearch) params.search = debouncedSearch
    if (selectedCategory) params.category = selectedCategory
    if (sort !== 'default') params.sort = sortMap[sort] || sort
    params.page = currentPage
    dispatch(fetchProducts(params))
  }, [dispatch, debouncedSearch, selectedCategory, sort, currentPage])

  const handleCategoryClick = (categoryId) => {
    const newCategory = selectedCategory === categoryId ? '' : categoryId
    setSelectedCategory(newCategory)
  }

  const handleSortChange = (e) => {
    setSort(e.target.value)
  }

  const handlePageChange = (e, value) => {
    const params = {}
    if (selectedCategory) params.category = selectedCategory
    if (sort !== 'default') params.sort = sort
    if (debouncedSearch) params.search = debouncedSearch
    params.page = value
    setSearchParams(params)
  }

  const getLocalized = (obj) => {
    if (!obj) return ''
    return obj[i18n.language] || obj.en || ''
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>{t('menu.title')}</Typography>

      <TextField
        fullWidth
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={t('menu.search')}
        slotProps={{ input: { startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} /> } }}
        sx={{ mb: 3 }}
      />

      <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: 'wrap', gap: 1 }}>
        {!catLoading && categories.length > 0 && categories.map((cat) => (
          <Chip
            key={cat._id || cat.id}
            label={getLocalized(cat.name)}
            variant={selectedCategory === (cat._id || cat.id) ? 'filled' : 'outlined'}
            color="primary"
            onClick={() => handleCategoryClick(cat._id || cat.id)}
          />
        ))}
      </Stack>

      <FormControl size="small" sx={{ minWidth: 200, mb: 3 }}>
        <InputLabel>{t('common.filter')}</InputLabel>
        <Select value={sort} onChange={handleSortChange} label={t('common.filter')}>
          {sortOptions.map((option) => (
            <MenuItem key={option} value={option}>
              {t(`menu.sort.${option}`)}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {prodLoading && <Loading />}
      {prodError && <ErrorState message={prodError} onRetry={() => dispatch(fetchProducts({ page: currentPage, category: selectedCategory, sort, search: debouncedSearch }))} />}
      {!prodLoading && !prodError && products.length === 0 && (
        <EmptyState message={t('menu.noResults')} />
      )}
      {!prodLoading && !prodError && products.length > 0 && (
        <>
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product._id || product.id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardActionArea onClick={() => navigate(`/products/${product._id || product.id}`)}>
                    {product.image && (
                      <CardMedia component="img" height="180" image={product.image} alt={getLocalized(product.name)} />
                    )}
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" noWrap>{getLocalized(product.name)}</Typography>
                      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 1 }}>
                        {product.discountedPrice ? (
                          <>
                            <Typography variant="h6" color="primary" fontWeight={700}>${product.discountedPrice}</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>${product.price}</Typography>
                          </>
                        ) : (
                          <Typography variant="h6" color="primary" fontWeight={700}>${product.price}</Typography>
                        )}
                      </Stack>
                      {product.rating && (
                        <Rating value={product.rating} readOnly size="small" sx={{ mt: 1 }} />
                      )}
                    </CardContent>
                  </CardActionArea>
                  <CardActions sx={{ px: 2, pb: 2 }}>
                    <Button
                      variant="contained"
                      fullWidth
                      size="small"
                      onClick={() => dispatch(addToCart({ productId: product._id || product.id, quantity: 1 }))}
                    >
                      {t('menu.addToCart')}
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>

          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
              />
            </Box>
          )}
        </>
      )}
    </Container>
  )
}
