import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import {
  Box, Container, Typography, Button, Card, CardContent, TextField,
  RadioGroup, FormControlLabel, Radio, FormControl,
  Grid, Stack, Stepper, Step, StepLabel, Divider, Alert, Dialog,
  DialogTitle, DialogContent, DialogActions, List, ListItem,
  ListItemText,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import { addressesApi, checkoutApi } from '../../services/api'
import { fetchCart } from '../../store/cartSlice'
import { createOrder } from '../../store/ordersSlice'
import Loading from '../../components/common/Loading'
import ErrorState from '../../components/common/ErrorState'

const steps = ['checkout.address', 'checkout.payment', 'checkout.coupon', 'checkout.validate', 'checkout.review']

export default function CheckoutPage() {
  const { t, i18n } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { items: cartItems, subtotal, loading: cartLoading, error: cartError } = useSelector((state) => state.cart)
  const { loading: orderLoading } = useSelector((state) => state.orders)

  const [activeStep, setActiveStep] = useState(0)
  const [addresses, setAddresses] = useState([])
  const [addressesLoading, setAddressesLoading] = useState(true)
  const [addressesError, setAddressesError] = useState(null)
  const [selectedAddress, setSelectedAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [couponError, setCouponError] = useState(null)
  const [addressDialogOpen, setAddressDialogOpen] = useState(false)
  const [orderError, setOrderError] = useState(null)
  const [validatedTotals, setValidatedTotals] = useState(null)
  const [validating, setValidating] = useState(false)
  const [validationError, setValidationError] = useState(null)

  const deliveryFee = validatedTotals?.deliveryFee ?? (subtotal >= 50 ? 0 : 5.99)
  const discount = validatedTotals?.discount ?? (appliedCoupon
    ? (appliedCoupon.type === 'percentage'
      ? (subtotal * appliedCoupon.value) / 100
      : appliedCoupon.value)
    : 0)
  const total = validatedTotals?.total ?? (subtotal + deliveryFee - discount)

  const { register, handleSubmit, reset, formState: { errors: addrErrors } } = useForm()

  useEffect(() => {
    dispatch(fetchCart())
    fetchAddresses()
  }, [dispatch])

  const fetchAddresses = async () => {
    setAddressesLoading(true)
    setAddressesError(null)
    try {
      const res = await addressesApi.getAll()
      const list = res.data?.data?.addresses || res.data?.data || []
      setAddresses(list)
      if (list.length > 0 && !selectedAddress) {
        const defaultAddr = list.find((a) => a.isDefault) || list[0]
        setSelectedAddress(defaultAddr._id || defaultAddr.id)
      }
    } catch (err) {
      setAddressesError(err.response?.data || err.message)
    } finally {
      setAddressesLoading(false)
    }
  }

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return
    setCouponError(null)
    try {
      const { couponsApi } = await import('../../services/api')
      const res = await couponsApi.list({ code: couponCode.trim() })
      const couponData = res.data?.data?.coupons?.[0] || res.data?.data?.[0]
      if (couponData) {
        setAppliedCoupon(couponData)
        setCouponError(null)
      } else {
        setCouponError('Invalid coupon')
      }
    } catch {
      setCouponError('Invalid coupon')
    }
  }

  const handleAddAddress = async (data) => {
    try {
      await addressesApi.create(data)
      setAddressDialogOpen(false)
      reset()
      fetchAddresses()
    } catch {
      // ignore
    }
  }

  const handleValidate = async () => {
    setValidating(true)
    setValidationError(null)
    try {
      const res = await checkoutApi.validate({
        addressId: selectedAddress,
        ...(appliedCoupon && { couponCode: appliedCoupon.code || appliedCoupon.couponCode }),
      })
      setValidatedTotals(res.data?.data || res.data)
      setActiveStep((prev) => Math.min(prev + 1, steps.length - 1))
    } catch (err) {
      setValidationError(err.response?.data?.message || err.response?.data || err.message || t('common.error'))
    } finally {
      setValidating(false)
    }
  }

  const handlePlaceOrder = async () => {
    setOrderError(null)
    const payload = {
      addressId: selectedAddress,
      paymentMethod,
      ...(appliedCoupon && { couponCode: appliedCoupon.code || appliedCoupon.couponCode }),
    }

    try {
      const result = await dispatch(createOrder(payload)).unwrap()
      const order = result?.order || result
      if (paymentMethod === 'paymob') {
        if (order?.checkoutUrl) {
          window.location.href = order.checkoutUrl
        } else if (order?.paymentUrl) {
          window.location.href = order.paymentUrl
        } else if (order?.url) {
          window.location.href = order.url
        } else {
          navigate('/account/orders')
        }
      } else {
        navigate('/account/orders')
      }
    } catch (err) {
      const msg = typeof err === 'string' ? err : err?.message || t('checkout.orderFailed')
      setOrderError(msg)
    }
  }

  const handleNext = () => {
    if (activeStep === 0 && !selectedAddress) return
    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1))
  }

  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0))
  }

  if (cartLoading) return <Loading />
  if (cartError) return <ErrorState message={cartError} onRetry={() => dispatch(fetchCart())} />
  if (cartItems.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>{t('checkout.title')}</Typography>
        <Typography color="text.secondary">{t('cart.empty')}</Typography>
      </Container>
    )
  }

  const renderAddressStep = () => (
    <Box>
      <Typography variant="h6" gutterBottom>{t('checkout.selectAddress')}</Typography>
      {addressesLoading && <Loading />}
      {addressesError && <ErrorState message={addressesError} onRetry={fetchAddresses} />}
      {!addressesLoading && !addressesError && (
        <>
          <FormControl component="fieldset">
            <RadioGroup value={selectedAddress} onChange={(e) => setSelectedAddress(e.target.value)}>
              {addresses.map((addr) => {
                const addrId = addr._id || addr.id
                return (
                  <FormControlLabel
                    key={addrId}
                    value={addrId}
                    control={<Radio />}
                    label={
                      <Box>
                        <Typography variant="body1">
                          {addr.street}, {addr.building}
                          {addr.floor ? ` - ${t('address.floor')} ${addr.floor}` : ''}
                          {addr.apartment ? ` - ${t('address.apartment')} ${addr.apartment}` : ''}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {addr.city}{addr.zone ? ` - ${addr.zone}` : ''}
                        </Typography>
                        {addr.phone && (
                          <Typography variant="body2" color="text.secondary">{addr.phone}</Typography>
                        )}
                      </Box>
                    }
                    sx={{ mb: 1 }}
                  />
                )
              })}
            </RadioGroup>
          </FormControl>
          <Button
            startIcon={<AddIcon />}
            onClick={() => setAddressDialogOpen(true)}
            sx={{ mt: 2 }}
          >
            {t('checkout.addAddress')}
          </Button>
        </>
      )}
    </Box>
  )

  const renderPaymentStep = () => (
    <Box>
      <Typography variant="h6" gutterBottom>{t('checkout.payment')}</Typography>
      <FormControl component="fieldset">
        <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
          <FormControlLabel value="cod" control={<Radio />} label={t('checkout.cod')} />
          <FormControlLabel value="paymob" control={<Radio />} label={t('checkout.paymob')} />
        </RadioGroup>
      </FormControl>
    </Box>
  )

  const renderCouponStep = () => (
    <Box>
      <Typography variant="h6" gutterBottom>{t('checkout.coupon')}</Typography>
      <Stack direction="row" spacing={2} alignItems="flex-start">
        <TextField
          size="small"
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value)}
          placeholder={t('checkout.couponCode')}
          disabled={!!appliedCoupon}
        />
        {appliedCoupon ? (
          <Button
            variant="outlined"
            color="error"
            onClick={() => { setAppliedCoupon(null); setCouponCode(''); setCouponError(null) }}
          >
            {t('checkout.removeCoupon')}
          </Button>
        ) : (
          <Button variant="contained" onClick={handleApplyCoupon}>
            {t('checkout.apply')}
          </Button>
        )}
      </Stack>
      {couponError && <Alert severity="error" sx={{ mt: 1 }}>{couponError}</Alert>}
      {appliedCoupon && (
        <Alert severity="success" sx={{ mt: 1 }}>
          {appliedCoupon.type === 'percentage' ? `${appliedCoupon.value}%` : `$${appliedCoupon.value}`} {t('checkout.coupon')}
        </Alert>
      )}
    </Box>
  )

  const renderValidateStep = () => (
    <Box>
      <Typography variant="h6" gutterBottom>{t('checkout.validate')}</Typography>
      {validationError && <Alert severity="error" sx={{ mb: 2 }}>{validationError}</Alert>}
      {validatedTotals ? (
        <Stack spacing={1}>
          <Stack direction="row" justifyContent="space-between">
            <Typography>{t('cart.subtotal')}</Typography>
            <Typography>${(validatedTotals.subtotal ?? subtotal).toFixed(2)}</Typography>
          </Stack>
          <Stack direction="row" justifyContent="space-between">
            <Typography>{t('cart.deliveryFee')}</Typography>
            <Typography>{(validatedTotals.deliveryFee ?? deliveryFee) === 0 ? 'Free' : `$${(validatedTotals.deliveryFee ?? deliveryFee).toFixed(2)}`}</Typography>
          </Stack>
          {(validatedTotals.discount ?? discount) > 0 && (
            <Stack direction="row" justifyContent="space-between">
              <Typography color="success.main">Discount</Typography>
              <Typography color="success.main">-${(validatedTotals.discount ?? discount).toFixed(2)}</Typography>
            </Stack>
          )}
          <Divider />
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="h6">{t('cart.total')}</Typography>
            <Typography variant="h6" color="primary" fontWeight={700}>${(validatedTotals.total ?? total).toFixed(2)}</Typography>
          </Stack>
        </Stack>
      ) : (
        <Typography color="text.secondary">{t('checkout.validateClick')}</Typography>
      )}
    </Box>
  )

  const renderReviewStep = () => (
    <Box>
      <Typography variant="h6" gutterBottom>{t('checkout.review')}</Typography>
      <List dense>
        {cartItems.map((item) => {
          const name = item.product?.name || item.name || {}
          const unitPrice = item.product?.discountedPrice || item.product?.price || item.price || 0
          const qty = item.quantity || 1
          return (
            <ListItem key={item.product?._id || item.product?.id || item.productId}>
              <ListItemText
                primary={name[i18n.language] || name.en || ''}
                secondary={`${qty} x $${unitPrice.toFixed(2)}`}
              />
              <Typography>${(unitPrice * qty).toFixed(2)}</Typography>
            </ListItem>
          )
        })}
      </List>
      <Divider sx={{ my: 2 }} />
      <Stack spacing={1}>
        <Stack direction="row" justifyContent="space-between">
          <Typography>{t('cart.subtotal')}</Typography>
          <Typography>${subtotal.toFixed(2)}</Typography>
        </Stack>
        <Stack direction="row" justifyContent="space-between">
          <Typography>{t('cart.deliveryFee')}</Typography>
          <Typography>{deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}</Typography>
        </Stack>
        {discount > 0 && (
          <Stack direction="row" justifyContent="space-between">
            <Typography color="success.main">Discount</Typography>
            <Typography color="success.main">-${discount.toFixed(2)}</Typography>
          </Stack>
        )}
        <Divider />
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="h6">{t('cart.total')}</Typography>
          <Typography variant="h6" color="primary" fontWeight={700}>${total.toFixed(2)}</Typography>
        </Stack>
      </Stack>
    </Box>
  )

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>{t('checkout.title')}</Typography>

      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{t(label)}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Card sx={{ p: 3, mb: 3 }}>
        {activeStep === 0 && renderAddressStep()}
        {activeStep === 1 && renderPaymentStep()}
        {activeStep === 2 && renderCouponStep()}
        {activeStep === 3 && renderValidateStep()}
        {activeStep === 4 && renderReviewStep()}
      </Card>

      {orderError && <Alert severity="error" sx={{ mb: 2 }}>{orderError}</Alert>}

      <Stack direction="row" justifyContent="space-between">
        <Button disabled={activeStep === 0} onClick={handleBack}>
          {t('common.back')}
        </Button>
        {activeStep === 3 ? (
          <Button variant="contained" onClick={handleValidate} disabled={validating}>
            {validating ? t('common.loading') : t('checkout.validate')}
          </Button>
        ) : activeStep < steps.length - 1 ? (
          <Button variant="contained" onClick={handleNext}>
            {t('common.next')}
          </Button>
        ) : (
          <Button
            variant="contained"
            size="large"
            onClick={handlePlaceOrder}
            disabled={orderLoading || !selectedAddress}
          >
            {orderLoading ? t('common.loading') : t('checkout.placeOrder')}
          </Button>
        )}
      </Stack>

      <Dialog open={addressDialogOpen} onClose={() => setAddressDialogOpen(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmit(handleAddAddress)}>
          <DialogTitle>{t('checkout.addAddress')}</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                label={t('address.street')}
                fullWidth
                {...register('street', { required: true })}
                error={!!addrErrors.street}
              />
              <TextField
                label={t('address.city')}
                fullWidth
                {...register('city', { required: true })}
                error={!!addrErrors.city}
              />
              <TextField label={t('address.zone')} fullWidth {...register('zone')} />
              <TextField label={t('address.building')} fullWidth {...register('building')} />
              <TextField label={t('address.floor')} fullWidth {...register('floor')} type="number" />
              <TextField label={t('address.apartment')} fullWidth {...register('apartment')} />
              <TextField label={t('address.phone')} fullWidth {...register('phone')} />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setAddressDialogOpen(false)}>{t('common.cancel')}</Button>
            <Button type="submit" variant="contained">{t('common.save')}</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  )
}
