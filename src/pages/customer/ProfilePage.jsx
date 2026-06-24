import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import {
  Box, Container, Typography, Button, Card, CardContent, Grid, Stack,
  Avatar, TextField, Divider, Alert,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import BadgeIcon from '@mui/icons-material/Badge';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LogoutIcon from '@mui/icons-material/Logout';
import EditIcon from '@mui/icons-material/Edit';
import LockIcon from '@mui/icons-material/Lock';
import { usersApi } from '../../services/api';
import { fetchMe, logoutUser } from '../../store/authSlice';
import { toast } from 'react-toastify';
import Loading from '../../components/common/Loading';
import ErrorState from '../../components/common/ErrorState';

export default function ProfilePage() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, loading, error, isAuthenticated } = useSelector((state) => state.auth);

  const [editMode, setEditMode] = useState(false);
  const [passwordMode, setPasswordMode] = useState(false);
  const [success, setSuccess] = useState('');

  const {
    register: registerEdit,
    handleSubmit: handleEditSubmit,
    formState: { errors: editErrors },
    reset: resetEdit,
  } = useForm();

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    watch,
    formState: { errors: passwordErrors },
    reset: resetPassword,
  } = useForm();

  const handleSaveProfile = async (formData) => {
    try {
      await usersApi.updateMe({
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
      });
      await dispatch(fetchMe());
      toast.success(t('profile.saved'));
      setEditMode(false);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || t('common.error'));
    }
  };

  const handleChangePassword = async (data) => {
    try {
      await usersApi.changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });
      toast.success(t('profile.passwordChanged'));
      setPasswordMode(false);
      resetPassword();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || t('common.error'));
    }
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/login');
  };

  useEffect(() => {
    if (isAuthenticated && !user) {
      dispatch(fetchMe());
    }
  }, [dispatch, isAuthenticated, user]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString();
  };

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (loading && !user) return <Loading />;
  if (error && !user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <ErrorState message={error} />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h4">{t('profile.title')}</Typography>
        <Button
          variant="outlined"
          color="error"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
        >
          {t('nav.logout')}
        </Button>
      </Stack>

      {success && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Stack alignItems="center" spacing={2}>
                <Avatar
                  src={user?.avatar}
                  sx={{ width: 100, height: 100, bgcolor: 'primary.main' }}
                >
                  {user?.firstName?.charAt(0)}
                </Avatar>
                <Typography variant="h5">
                  {user?.firstName} {user?.lastName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {user?.role}
                </Typography>
              </Stack>

              <Divider sx={{ my: 2 }} />

              <Stack spacing={1.5}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <EmailIcon fontSize="small" color="action" />
                  <Typography variant="body2">{user?.email}</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <PhoneIcon fontSize="small" color="action" />
                  <Typography variant="body2">{user?.phone || '-'}</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <BadgeIcon fontSize="small" color="action" />
                  <Typography variant="body2">{user?.role}</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <CalendarTodayIcon fontSize="small" color="action" />
                  <Typography variant="body2">
                    {t('profile.memberSince')} {formatDate(user?.createdAt)}
                  </Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={3}>
            <Card>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <PersonIcon color="primary" />
                    <Typography variant="h6">{t('profile.personalInfo')}</Typography>
                  </Stack>
                  {!editMode && (
                    <Button
                      startIcon={<EditIcon />}
                      onClick={() => {
                        resetEdit({
                          firstName: user?.firstName || '',
                          lastName: user?.lastName || '',
                          phone: user?.phone || '',
                        });
                        setEditMode(true);
                      }}
                    >
                      {t('common.edit')}
                    </Button>
                  )}
                </Stack>

                {editMode ? (
                  <form onSubmit={handleEditSubmit(handleSaveProfile)}>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label={t('profile.firstName')}
                          {...registerEdit('firstName', { required: t('common.required') })}
                          error={!!editErrors.firstName}
                          helperText={editErrors.firstName?.message}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label={t('profile.lastName')}
                          {...registerEdit('lastName', { required: t('common.required') })}
                          error={!!editErrors.lastName}
                          helperText={editErrors.lastName?.message}
                        />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField
                          fullWidth
                          label={t('profile.phone')}
                          {...registerEdit('phone')}
                          error={!!editErrors.phone}
                          helperText={editErrors.phone?.message}
                        />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <Stack direction="row" spacing={1} justifyContent="flex-end">
                          <Button variant="outlined" onClick={() => setEditMode(false)}>
                            {t('common.cancel')}
                          </Button>
                          <Button type="submit" variant="contained">
                            {t('common.save')}
                          </Button>
                        </Stack>
                      </Grid>
                    </Grid>
                  </form>
                ) : (
                  <Stack spacing={1.5}>
                    <Typography variant="body1">
                      {t('profile.firstName')}: {user?.firstName}
                    </Typography>
                    <Typography variant="body1">
                      {t('profile.lastName')}: {user?.lastName}
                    </Typography>
                    <Typography variant="body1">
                      {t('profile.phone')}: {user?.phone || '-'}
                    </Typography>
                    <Typography variant="body1">
                      {t('profile.email')}: {user?.email}
                    </Typography>
                  </Stack>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <LockIcon color="primary" />
                    <Typography variant="h6">{t('profile.changePassword')}</Typography>
                  </Stack>
                  {!passwordMode && (
                    <Button
                      startIcon={<EditIcon />}
                      onClick={() => setPasswordMode(true)}
                    >
                      {t('common.edit')}
                    </Button>
                  )}
                </Stack>

                {passwordMode ? (
                  <form onSubmit={handlePasswordSubmit(handleChangePassword)}>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12 }}>
                        <TextField
                          fullWidth
                          type="password"
                          label={t('profile.currentPassword')}
                          {...registerPassword('currentPassword', { required: t('common.required') })}
                          error={!!passwordErrors.currentPassword}
                          helperText={passwordErrors.currentPassword?.message}
                        />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField
                          fullWidth
                          type="password"
                          label={t('profile.newPassword')}
                          {...registerPassword('newPassword', {
                            required: t('common.required'),
                            minLength: { value: 6, message: t('profile.passwordMinLength') },
                          })}
                          error={!!passwordErrors.newPassword}
                          helperText={passwordErrors.newPassword?.message}
                        />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField
                          fullWidth
                          type="password"
                          label={t('profile.confirmPassword')}
                          {...registerPassword('confirmPassword', {
                            required: t('common.required'),
                            validate: (value) =>
                              value === watch('newPassword') || t('profile.passwordMismatch'),
                          })}
                          error={!!passwordErrors.confirmPassword}
                          helperText={passwordErrors.confirmPassword?.message}
                        />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <Stack direction="row" spacing={1} justifyContent="flex-end">
                          <Button
                            variant="outlined"
                            onClick={() => {
                              setPasswordMode(false);
                              resetPassword();
                            }}
                          >
                            {t('common.cancel')}
                          </Button>
                          <Button type="submit" variant="contained">
                            {t('profile.changePassword')}
                          </Button>
                        </Stack>
                      </Grid>
                    </Grid>
                  </form>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    {t('profile.passwordInfo')}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
}
