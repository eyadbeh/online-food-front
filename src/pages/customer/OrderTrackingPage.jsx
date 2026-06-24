import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Box, Container, Typography, Card, CardContent, Stack,
  Stepper, Step, StepLabel, StepContent, Chip, Divider,
} from '@mui/material'
import axiosInstance from '../../services/axios'
import Loading from '../../components/common/Loading'
import EmptyState from '../../components/common/EmptyState'
import ErrorState from '../../components/common/ErrorState'

const statusSteps = ['placed', 'confirmed', 'preparing', 'out_for_delivery', 'delivered']

export default function OrderTrackingPage() {
  const { t } = useTranslation()
  const { orderId } = useParams()
  const [order, setOrder] = useState(null)
  const [tracking, setTracking] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!orderId) return
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const [orderRes, trackingRes] = await Promise.all([
          axiosInstance.get(`/orders/${orderId}`),
          axiosInstance.get(`/orders/${orderId}/tracking`),
        ])
        setOrder(orderRes.data.order || orderRes.data.data || orderRes.data)
        const trackingData = trackingRes.data.tracking || trackingRes.data.data || trackingRes.data || []
        setTracking(Array.isArray(trackingData) ? trackingData : [])
      } catch (err) {
        setError(err.response?.data?.message || err.message || t('common.error'))
      }
      setLoading(false)
    }
    fetchData()
  }, [orderId, t])

  const activeStep = order ? statusSteps.indexOf(order.status) : -1

  const formatDateTime = (dateStr) => {
    if (!dateStr) return ''
    return new Date(dateStr).toLocaleString()
  }

  if (loading) return <Loading />
  if (error) return <ErrorState message={error} onRetry={() => window.location.reload()} />
  if (!order) return <EmptyState message={t('common.noData')} />

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom>
        {t('orderTracking.title')}
      </Typography>

      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Stack spacing={1}>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('orderTracking.orderId')}
              </Typography>
              <Typography variant="body1" fontWeight="bold">
                #{order._id?.toString().slice(-8).toUpperCase() || order.id?.toString().slice(-8).toUpperCase()}
              </Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {t('orderTracking.status')}
              </Typography>
              <Chip
                label={t(`status.${order.status}`, { defaultValue: order.status })}
                color={order.status === 'cancelled' ? 'error' : 'primary'}
                size="small"
              />
            </Stack>
            {order.total != null && (
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">
                  {t('order.total')}
                </Typography>
                <Typography variant="body1" fontWeight="bold">
                  ${order.total?.toFixed(2)}
                </Typography>
              </Stack>
            )}
          </Stack>
        </CardContent>
      </Card>

      <Typography variant="h5" gutterBottom>
        {t('orderTracking.timeline')}
      </Typography>

      {tracking.length === 0 ? (
        <Card>
          <CardContent>
            <Stepper activeStep={activeStep >= 0 ? activeStep : 0} orientation="vertical">
              {statusSteps.map((step) => (
                <Step key={step}>
                  <StepLabel>{t(`status.${step}`)}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent>
            <Stepper activeStep={activeStep >= 0 ? activeStep : 0} orientation="vertical">
              {tracking.map((entry, idx) => (
                <Step key={idx} completed={entry.completed ?? true}>
                  <StepLabel>
                    <Typography variant="subtitle2">
                      {t(`status.${entry.status}`, { defaultValue: entry.status })}
                    </Typography>
                    {entry.timestamp && (
                      <Typography variant="caption" color="text.secondary">
                        {formatDateTime(entry.timestamp)}
                      </Typography>
                    )}
                  </StepLabel>
                  {entry.note && (
                    <StepContent>
                      <Typography variant="body2" color="text.secondary">
                        {entry.note}
                      </Typography>
                    </StepContent>
                  )}
                </Step>
              ))}
            </Stepper>
          </CardContent>
        </Card>
      )}
    </Container>
  )
}
