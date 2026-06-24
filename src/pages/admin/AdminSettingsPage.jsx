import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  Box, Typography, TextField, Button, Card, CardContent, Grid,
  Switch, FormControlLabel, Stack, Divider,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import { toast } from 'react-toastify';
import { useForm, Controller } from 'react-hook-form';
import { fetchSettings, updateSettings } from '../../store/settingsSlice';
import Loading from '../../components/common/Loading';
import ErrorState from '../../components/common/ErrorState';

export default function AdminSettingsPage() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { settings, loading, error } = useSelector((state) => state.settings);

  const {
    register, handleSubmit, reset, control,
    formState: { isDirty },
  } = useForm({
    defaultValues: {
      name: { en: '', ar: '' },
      logo: '',
      supportEmail: '',
      supportPhone: '',
      workingHours: '',
      facebookUrl: '',
      instagramUrl: '',
      twitterUrl: '',
      tiktokUrl: '',
      aiEnabled: false,
    },
  });

  useEffect(() => {
    dispatch(fetchSettings());
  }, [dispatch]);

  useEffect(() => {
    if (settings) {
      reset({
        name: { en: settings.name?.en || '', ar: settings.name?.ar || '' },
        logo: settings.logo || '',
        supportEmail: settings.supportEmail || '',
        supportPhone: settings.supportPhone || '',
        workingHours: settings.workingHours || '',
        facebookUrl: settings.facebookUrl || '',
        instagramUrl: settings.instagramUrl || '',
        twitterUrl: settings.twitterUrl || '',
        tiktokUrl: settings.tiktokUrl || '',
        aiEnabled: settings.aiEnabled || false,
      });
    }
  }, [settings, reset]);

  const onSubmit = async (data) => {
    try {
      await dispatch(updateSettings(data)).unwrap();
      toast.success(t('settings.updated'));
    } catch (err) {
      toast.error(typeof err === 'string' ? err : err?.message || t('common.error'));
    }
  };

  if (loading && !settings) return <Loading />;
  if (error && !settings) return <ErrorState message={error} onRetry={() => dispatch(fetchSettings())} />;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('settings.title')}
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {t('settings.restaurantInfo')}
            </Typography>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t('settings.nameEn')}
                  {...register('name.en')}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t('settings.nameAr')}
                  {...register('name.ar')}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t('settings.logo')}
                  {...register('logo')}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t('settings.supportEmail')}
                  {...register('supportEmail')}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t('settings.supportPhone')}
                  {...register('supportPhone')}
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" gutterBottom>
              {t('settings.workingHours')}
            </Typography>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label={t('settings.workingHours')}
                  {...register('workingHours')}
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" gutterBottom>
              {t('settings.socialLinks')}
            </Typography>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t('settings.facebookUrl')}
                  {...register('facebookUrl')}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t('settings.instagramUrl')}
                  {...register('instagramUrl')}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t('settings.twitterUrl')}
                  {...register('twitterUrl')}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={t('settings.tiktokUrl')}
                  {...register('tiktokUrl')}
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" gutterBottom>
              {t('settings.aiSettings')}
            </Typography>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12 }}>
                <Controller
                  name="aiEnabled"
                  control={control}
                  render={({ field }) => (
                    <FormControlLabel
                      control={<Switch checked={field.value} onChange={field.onChange} />}
                      label={t('settings.aiEnabled')}
                    />
                  )}
                />
              </Grid>
            </Grid>

            <Stack direction="row" justifyContent="flex-end" sx={{ mt: 3 }}>
              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
                disabled={!isDirty || loading}
              >
                {t('common.save')}
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </form>
    </Box>
  );
}
