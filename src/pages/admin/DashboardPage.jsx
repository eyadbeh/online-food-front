import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ReceiptIcon from '@mui/icons-material/Receipt';
import InventoryIcon from '@mui/icons-material/Inventory';
import PeopleIcon from '@mui/icons-material/People';
import Loading from '../../components/common/Loading';
import ErrorState from '../../components/common/ErrorState';
import { fetchSummary, fetchRevenuePerDay, fetchTopProducts } from '../../store/analyticsSlice';
import { dashboardApi } from '../../services/api';

export default function DashboardPage() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { summary, revenuePerDay, topProducts } = useSelector((state) => state.analytics);

  const [summaryLoading, setSummaryLoading] = useState(true);
  const [summaryError, setSummaryError] = useState(null);
  const [revenueLoading, setRevenueLoading] = useState(true);
  const [revenueError, setRevenueError] = useState(null);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState(null);
  const [statusBreakdown, setStatusBreakdown] = useState([]);
  const [statusLoading, setStatusLoading] = useState(true);
  const [statusError, setStatusError] = useState(null);

  useEffect(() => {
    dispatch(fetchSummary())
      .unwrap()
      .then(() => setSummaryLoading(false))
      .catch((err) => {
        setSummaryError(typeof err === 'string' ? err : err?.message || t('common.error'));
        setSummaryLoading(false);
      });
    dispatch(fetchRevenuePerDay())
      .unwrap()
      .then(() => setRevenueLoading(false))
      .catch((err) => {
        setRevenueError(typeof err === 'string' ? err : err?.message || t('common.error'));
        setRevenueLoading(false);
      });
    dispatch(fetchTopProducts())
      .unwrap()
      .then(() => setProductsLoading(false))
      .catch((err) => {
        setProductsError(typeof err === 'string' ? err : err?.message || t('common.error'));
        setProductsLoading(false);
      });
    fetchStatusBreakdown();
  }, [dispatch, t]);

  const fetchStatusBreakdown = async () => {
    setStatusLoading(true);
    setStatusError(null);
    try {
      const res = await dashboardApi.getOrderStatusBreakdown();
      const data = res.data?.data || res.data;
      setStatusBreakdown(Array.isArray(data) ? data : []);
    } catch (err) {
      setStatusError(typeof err === 'string' ? err : err?.message || t('common.error'));
    } finally {
      setStatusLoading(false);
    }
  };

  const summaryCards = [
    { label: t('dashboard.totalRevenue'), value: summary?.totalRevenue, icon: AttachMoneyIcon, color: '#4caf50' },
    { label: t('dashboard.totalOrders'), value: summary?.totalOrders, icon: ReceiptIcon, color: '#2196f3' },
    { label: t('dashboard.productsCount'), value: summary?.productsCount, icon: InventoryIcon, color: '#ff9800' },
    { label: t('dashboard.usersCount'), value: summary?.usersCount, icon: PeopleIcon, color: '#9c27b0' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('dashboard.title')}
      </Typography>
      {summaryLoading ? (
        <Loading />
      ) : summaryError ? (
        <ErrorState message={summaryError} onRetry={() => {
          setSummaryLoading(true);
          setSummaryError(null);
          dispatch(fetchSummary())
            .unwrap()
            .then(() => setSummaryLoading(false))
            .catch((err) => {
              setSummaryError(typeof err === 'string' ? err : err?.message || t('common.error'));
              setSummaryLoading(false);
            });
        }} />
      ) : (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {summaryCards.map((card) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={card.label}>
              <Card>
                <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <card.icon sx={{ fontSize: 48, color: card.color }} />
                  <Box>
                    <Typography variant="h5" fontWeight="bold">
                      {card.value ?? '-'}
                    </Typography>
                    <Typography color="text.secondary" variant="body2">
                      {card.label}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {t('dashboard.revenuePerDay')}
              </Typography>
              {revenueLoading ? (
                <Loading />
              ) : revenueError ? (
                <ErrorState message={revenueError} onRetry={() => {
                  setRevenueLoading(true);
                  setRevenueError(null);
                  dispatch(fetchRevenuePerDay())
                    .unwrap()
                    .then(() => setRevenueLoading(false))
                    .catch((err) => {
                      setRevenueError(typeof err === 'string' ? err : err?.message || t('common.error'));
                      setRevenueLoading(false);
                    });
                }} />
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={Array.isArray(revenuePerDay) ? revenuePerDay : []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#2196f3" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {t('dashboard.topProducts')}
              </Typography>
              {productsLoading ? (
                <Loading />
              ) : productsError ? (
                <ErrorState message={productsError} onRetry={() => {
                  setProductsLoading(true);
                  setProductsError(null);
                  dispatch(fetchTopProducts())
                    .unwrap()
                    .then(() => setProductsLoading(false))
                    .catch((err) => {
                      setProductsError(typeof err === 'string' ? err : err?.message || t('common.error'));
                      setProductsLoading(false);
                    });
                }} />
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={Array.isArray(topProducts) ? topProducts : []}
                    layout="vertical"
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="name" width={120} />
                    <Tooltip />
                    <Bar dataKey="totalQuantity" fill="#ff9800" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {t('dashboard.orderStatus')}
              </Typography>
              {statusLoading ? (
                <Loading />
              ) : statusError ? (
                <ErrorState message={statusError} onRetry={fetchStatusBreakdown} />
              ) : statusBreakdown.length === 0 ? (
                <Typography color="text.secondary">{t('common.noData')}</Typography>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={statusBreakdown} dataKey="count" nameKey="_id" cx="50%" cy="50%" outerRadius={100} label>
                      {statusBreakdown.map((entry, index) => (
                        <Cell key={index} fill={['#2196f3', '#4caf50', '#ff9800', '#f44336', '#9c27b0', '#00bcd4', '#ff5722', '#607d8b'][index % 8]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
