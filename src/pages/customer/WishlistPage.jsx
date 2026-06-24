import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Box, Container, Typography, Button, Card, CardMedia, CardContent,
  Grid, Stack, IconButton,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { fetchWishlist, removeFromWishlist } from '../../store/wishlistSlice';
import { addToCart } from '../../store/cartSlice';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import ConfirmDialog from '../../components/common/ConfirmDialog';

export default function WishlistPage() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { products, loading, error } = useSelector((state) => state.wishlist);
  const { loading: cartLoading } = useSelector((state) => state.cart);

  const [removeTarget, setRemoveTarget] = useState(null);

  useEffect(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  const getLocalized = (obj) => {
    if (!obj) return '';
    return obj[i18n.language] || obj.en || '';
  };

  const getProductId = (product) =>
    product._id || product.id || product.product?._id || product.product?.id;

  const getProductImage = (product) =>
    product.image || product.product?.image || '';

  const getProductName = (product) =>
    product.name || product.product?.name || {};

  const getProductPrice = (product) =>
    product.discountedPrice || product.price ||
    product.product?.discountedPrice || product.product?.price || 0;

  const handleRemove = async () => {
    if (!removeTarget) return;
    await dispatch(removeFromWishlist(removeTarget));
    setRemoveTarget(null);
  };

  const handleAddToCart = async (product) => {
    const productId = product._id || product.id || product.product?._id || product.product?.id;
    await dispatch(addToCart({ productId, quantity: 1 }));
  };

  if (loading && products.length === 0) return <Loading />;
  if (error && products.length === 0) return <ErrorState message={error} onRetry={() => dispatch(fetchWishlist())} />;

  return (
    <Container maxWidth="lg">
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
        <FavoriteIcon color="error" />
        <Typography variant="h4">{t('wishlist.title')}</Typography>
      </Stack>

      {products.length === 0 ? (
        <EmptyState message={t('wishlist.empty')} />
      ) : (
        <Grid container spacing={3}>
          {products.map((product) => {
            const productId = getProductId(product);
            const name = getProductName(product);
            const image = getProductImage(product);
            const price = getProductPrice(product);

            return (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={productId}>
                <Card>
                  <CardMedia
                    component="img"
                    height="180"
                    image={image || '/placeholder.jpg'}
                    alt={getLocalized(name)}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent>
                    <Typography variant="h6" noWrap>
                      {getLocalized(name)}
                    </Typography>
                    <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                      ${price.toFixed(2)}
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<ShoppingCartIcon />}
                        onClick={() => handleAddToCart(product)}
                        disabled={cartLoading}
                      >
                        {t('cart.add')}
                      </Button>
                      <IconButton
                        color="error"
                        onClick={() => setRemoveTarget(productId)}
                        size="small"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}

      {products.length === 0 && (
        <Stack alignItems="center" sx={{ mt: 2 }}>
          <Button
            variant="outlined"
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate('/menu')}
          >
            {t('wishlist.browseMenu')}
          </Button>
        </Stack>
      )}

      <ConfirmDialog
        open={!!removeTarget}
        title={t('wishlist.removeTitle')}
        message={t('wishlist.removeConfirm')}
        onConfirm={handleRemove}
        onCancel={() => setRemoveTarget(null)}
      />
    </Container>
  );
}
