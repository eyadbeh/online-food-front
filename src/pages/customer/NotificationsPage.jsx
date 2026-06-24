import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  Box, Container, Typography, Button, IconButton, Card, CardContent, Stack, Pagination,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import InfoIcon from '@mui/icons-material/Info';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import DeleteIcon from '@mui/icons-material/Delete';
import {
  fetchNotifications, markNotificationRead, markAllNotificationsRead, deleteNotification, addNotification,
} from '../../store/notificationsSlice';
import { SOCKET_EVENTS } from '../../constants';
import { useSocket } from '../../hooks/useSocket';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';

const TYPE_ICONS = {
  info: InfoIcon,
  warning: WarningIcon,
  success: CheckCircleIcon,
  error: ErrorIcon,
};

const ITEMS_PER_PAGE = 10;

export default function NotificationsPage() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const socket = useSocket();

  const { items: notifications, unreadCount, loading, error } = useSelector(
    (state) => state.notifications
  );

  const [pageNum, setPageNum] = useState(1);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  useEffect(() => {
    if (!socket) return;
    const handler = (data) => {
      dispatch(addNotification(data.notification));
    };
    socket.on(SOCKET_EVENTS.NOTIFICATION_RECEIVED, handler);
    return () => socket.off(SOCKET_EVENTS.NOTIFICATION_RECEIVED, handler);
  }, [socket, dispatch]);

  const handleMarkRead = async (id) => {
    await dispatch(markNotificationRead(id));
  };

  const handleMarkAllRead = async () => {
    await dispatch(markAllNotificationsRead());
  };

  const handleDeleteNotification = async (id, e) => {
    e.stopPropagation();
    await dispatch(deleteNotification(id));
  };

  const getTimeAgo = (dateStr) => {
    if (!dateStr) return '';
    const now = new Date();
    const date = new Date(dateStr);
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return t('notifications.justNow');
    if (diffMins < 60) return t('notifications.minutesAgo', { count: diffMins });
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return t('notifications.hoursAgo', { count: diffHours });
    const diffDays = Math.floor(diffHours / 24);
    return t('notifications.daysAgo', { count: diffDays });
  };

  const startIdx = (pageNum - 1) * ITEMS_PER_PAGE;
  const endIdx = startIdx + ITEMS_PER_PAGE;
  const paginated = notifications.slice(startIdx, endIdx);
  const totalPages = Math.ceil(notifications.length / ITEMS_PER_PAGE) || 1;

  if (loading && notifications.length === 0) return <Loading />;
  if (error && notifications.length === 0) {
    return <ErrorState message={error} onRetry={() => dispatch(fetchNotifications())} />;
  }

  return (
    <Container maxWidth="md">
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 3 }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <NotificationsIcon color="primary" />
          <Typography variant="h4">{t('notifications.title')}</Typography>
          {unreadCount > 0 && (
            <Typography variant="body2" color="text.secondary">
              ({unreadCount} {t('notifications.unread')})
            </Typography>
          )}
        </Stack>
        <Stack direction="row" spacing={1}>
          {unreadCount > 0 && (
            <Button
              startIcon={<MarkEmailReadIcon />}
              onClick={handleMarkAllRead}
              size="small"
            >
              {t('notifications.markAllRead')}
            </Button>
          )}
        </Stack>
      </Stack>

      {notifications.length === 0 ? (
        <EmptyState message={t('notifications.empty')} />
      ) : (
        <>
          <Stack spacing={1}>
            {paginated.map((notification) => {
              const notifId = notification._id || notification.id;
              const IconComponent = TYPE_ICONS[notification.type] || InfoIcon;

              return (
                <Card
                  key={notifId}
                  sx={{
                    bgcolor: notification.read ? 'transparent' : 'action.hover',
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    if (!notification.read) {
                      handleMarkRead(notifId);
                    }
                  }}
                >
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <IconComponent
                        color={notification.type === 'error' ? 'error' : 'primary'}
                        sx={{ mt: 0.5 }}
                      />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle2">
                          {notification.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {notification.message}
                        </Typography>
                        <Typography variant="caption" color="text.disabled" sx={{ mt: 0.5, display: 'block' }}>
                          {getTimeAgo(notification.createdAt)}
                        </Typography>
                      </Box>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={(e) => handleDeleteNotification(notifId, e)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Stack>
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
    </Container>
  );
}
