import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Box, Container, Typography, Button, Card, CardContent, Grid, Stack,
  Stepper, Step, StepLabel, Chip, Pagination, Divider,
} from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import CancelIcon from '@mui/icons-material/Cancel';
import NearMeIcon from '@mui/icons-material/NearMe';
import { fetchOrders, cancelOrder } from '../../store/ordersSlice';
import { SOCKET_EVENTS } from '../../constants';
import { useSocket } from '../../hooks/useSocket';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import StatusBadge from '../../components/common/StatusBadge';

const statusSteps = ['placed', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'];
const cancellableStatuses = ['placed', 'confirmed'];

export default function OrdersPage() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const socket = useSocket();

  const { items: orders, total, page, limit, loading, error } = useSelector((state) => state.orders);

  const [expandedId, setExpandedId] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [pageNum, setPageNum] = useState(1);
  const totalPages = Math.ceil(total / limit) || 1;

  useEffect(() => {
    dispatch(fetchOrders({ page: pageNum, limit }));
  }, [dispatch, pageNum, limit]);

  useEffect(() => {
    if (!socket) return;
    const handler = () => {
      dispatch(fetchOrders({ page: pageNum, limit }));
    };
    socket.on(SOCKET_EVENTS.ORDER_STATUS_UPDATED, handler);
    return () => socket.off(SOCKET_EVENTS.ORDER_STATUS_UPDATED, handler);
  }, [socket, dispatch, pageNum, limit]);

  const handleCancel = async () => {
    if (!cancelTarget) return;
    try {
      await dispatch(cancelOrder(cancelTarget._id || cancelTarget.id)).unwrap();
    } catch {
      // ignore
    } finally {
      setCancelTarget(null);
    }
  };

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString();
  };

  if (loading && orders.length === 0) return <Loading />;
  if (error && orders.length === 0) return <ErrorState message={error} onRetry={() => dispatch(fetchOrders({ page: pageNum, limit }))} />;

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" gutterBottom>
        {t('orders.title')}
      </Typography>

      {orders.length === 0 ? (
        <EmptyState message={t('orders.empty')} />
      ) : (
        <>
          <Stack spacing={2}>
            {orders.map((order) => {
              const orderId = order._id || order.id;
              const isExpanded = expandedId === orderId;
              const activeStep = statusSteps.indexOf(order.status);
              const canCancel = cancellableStatuses.includes(order.status);

              return (
                <Card
                  key={orderId}
                  sx={{ cursor: 'pointer' }}
                  onClick={() => toggleExpand(orderId)}
                >
                  <CardContent>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      flexWrap="wrap"
                      spacing={1}
                    >
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <ReceiptLongIcon color="primary" />
                        <Box>
                          <Typography variant="subtitle1" fontWeight="bold">
                            #{orderId?.toString().slice(-8).toUpperCase()}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {formatDate(order.createdAt)}
                          </Typography>
                        </Box>
                      </Stack>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <StatusBadge status={order.status} />
                        <StatusBadge status={order.paymentStatus} />
                        <Typography variant="h6" sx={{ ml: 1 }}>
                          ${order.total?.toFixed(2)}
                        </Typography>
                      </Stack>
                    </Stack>

                    {isExpanded && (
                      <Box sx={{ mt: 3 }}>
                        <Divider sx={{ mb: 2 }} />

                        <Typography variant="subtitle2" gutterBottom>
                          {t('orders.items')}
                        </Typography>
                        {order.items?.map((item, idx) => {
                          const itemKey = item._id || item.id || idx;
                          const productName = item.product?.name || item.name || '';
                          return (
                            <Stack
                              key={itemKey}
                              direction="row"
                              justifyContent="space-between"
                              sx={{ py: 0.5 }}
                            >
                              <Typography variant="body2">
                                {typeof productName === 'object'
                                  ? productName.en || productName.ar || ''
                                  : productName}{' '}
                                x{item.quantity}
                              </Typography>
                              <Typography variant="body2">
                                ${(item.price * item.quantity)?.toFixed(2)}
                              </Typography>
                            </Stack>
                          );
                        })}

                        {order.address && (
                          <>
                            <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                              {t('orders.address')}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {order.address.street}, {order.address.building}
                              {order.address.floor ? `, ${t('addresses.floor')}: ${order.address.floor}` : ''}
                              {order.address.apartment ? `, ${t('addresses.apartment')}: ${order.address.apartment}` : ''}
                            </Typography>
                          </>
                        )}

                        <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                          {t('orders.statusTimeline')}
                        </Typography>
                        <Stepper activeStep={activeStep >= 0 ? activeStep : 0} alternativeLabel>
                          {statusSteps.map((step) => (
                            <Step key={step}>
                              <StepLabel>{t(`status.${step}`)}</StepLabel>
                            </Step>
                          ))}
                        </Stepper>

                        <Stack direction="row" justifyContent="flex-end" spacing={1} sx={{ mt: 2 }}>
                          <Button
                            variant="outlined"
                            startIcon={<NearMeIcon />}
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/account/orders/${orderId}/tracking`);
                            }}
                          >
                            {t('orders.track')}
                          </Button>
                          {canCancel && (
                            <Button
                              color="error"
                              variant="outlined"
                              startIcon={<CancelIcon />}
                              onClick={(e) => {
                                e.stopPropagation();
                                setCancelTarget(order);
                              }}
                            >
                              {t('orders.cancel')}
                            </Button>
                          )}
                        </Stack>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </Stack>

          {totalPages > 1 && (
            <Stack alignItems="center" sx={{ mt: 3 }}>
              <Pagination
                count={totalPages}
                page={pageNum}
                onChange={(_, value) => setPageNum(value)}
                color="primary"
              />
            </Stack>
          )}
        </>
      )}

      <ConfirmDialog
        open={!!cancelTarget}
        title={t('orders.cancelTitle')}
        message={t('orders.cancelConfirm')}
        onConfirm={handleCancel}
        onCancel={() => setCancelTarget(null)}
      />
    </Container>
  );
}
