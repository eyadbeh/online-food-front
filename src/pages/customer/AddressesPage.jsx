import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import {
  Box, Container, Typography, Button, Card, CardContent, Grid, Stack, Chip,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  FormControlLabel, Checkbox, Select, MenuItem, InputLabel, FormControl,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { addressesApi, zonesApi } from '../../services/api';
import { toast } from 'react-toastify';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import ConfirmDialog from '../../components/common/ConfirmDialog';

export default function AddressesPage() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [addresses, setAddresses] = useState([]);
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const {
    register, handleSubmit, reset, setValue,
    formState: { errors },
  } = useForm();

  const loadAddresses = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await addressesApi.getAll();
      const data = response.data.addresses || response.data.items || response.data;
      setAddresses(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadZones = async () => {
    try {
      const response = await zonesApi.list();
      const data = response.data.zones || response.data.items || response.data;
      setZones(Array.isArray(data) ? data : []);
    } catch {
      // zones are optional
    }
  };

  useEffect(() => {
    loadAddresses();
    loadZones();
  }, []);

  const openAddDialog = () => {
    setEditingAddress(null);
    reset({
      title: '', street: '', building: '', floor: '',
      apartment: '', phone: '', zone: '', isDefault: false,
    });
    setDialogOpen(true);
  };

  const openEditDialog = (address) => {
    setEditingAddress(address);
    reset({
      title: address.title || '',
      street: address.street || '',
      building: address.building || '',
      floor: address.floor || '',
      apartment: address.apartment || '',
      phone: address.phone || '',
      zone: address.zone?._id || address.zone || '',
      isDefault: address.isDefault || false,
    });
    setDialogOpen(true);
  };

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      if (editingAddress) {
        const id = editingAddress._id || editingAddress.id;
        await addressesApi.update(id, data);
      } else {
        await addressesApi.create(data);
      }
      setDialogOpen(false);
      await loadAddresses();
    } catch (err) {
      // error handled by form
    } finally {
      setSaving(false);
    }
  };

  const handleSetDefault = async (address) => {
    try {
      const id = address._id || address.id;
      await addressesApi.setDefault(id);
      toast.success(t('addresses.defaultSet'));
      await loadAddresses();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || t('common.error'));
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      const id = deleteTarget._id || deleteTarget.id;
      await addressesApi.delete(id);
      setDeleteTarget(null);
      await loadAddresses();
    } catch {
      // ignore
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={loadAddresses} />;

  return (
    <Container maxWidth="lg">
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h4">{t('addresses.title')}</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openAddDialog}>
          {t('addresses.add')}
        </Button>
      </Stack>

      {addresses.length === 0 ? (
        <EmptyState message={t('addresses.empty')} />
      ) : (
        <Grid container spacing={3}>
          {addresses.map((address) => {
            const id = address._id || address.id;
            const zoneName = address.zone?.name || address.zoneName || '';
            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={id}>
                <Card>
                  <CardContent>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                      <LocationOnIcon color="primary" />
                      <Typography variant="h6">{address.title}</Typography>
                      {address.isDefault && (
                        <Chip label={t('addresses.default')} size="small" color="primary" />
                      )}
                    </Stack>
                    <Typography variant="body2" color="text.secondary">
                      {address.street}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {[address.building, address.floor, address.apartment].filter(Boolean).join(', ')}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {address.phone}
                    </Typography>
                    {zoneName && (
                      <Chip label={zoneName} size="small" variant="outlined" sx={{ mt: 1 }} />
                    )}
                    <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                      {!address.isDefault && (
                        <Button
                          size="small"
                          startIcon={<StarBorderIcon />}
                          onClick={() => handleSetDefault(address)}
                        >
                          {t('addresses.setDefault')}
                        </Button>
                      )}
                      <Button
                        size="small"
                        startIcon={<EditIcon />}
                        onClick={() => openEditDialog(address)}
                      >
                        {t('common.edit')}
                      </Button>
                      <Button
                        size="small"
                        color="error"
                        startIcon={<DeleteIcon />}
                        onClick={() => setDeleteTarget(address)}
                      >
                        {t('common.delete')}
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogTitle>
            {editingAddress ? t('addresses.edit') : t('addresses.add')}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label={t('addresses.title')}
                  {...register('title', { required: t('common.required') })}
                  error={!!errors.title}
                  helperText={errors.title?.message}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label={t('addresses.street')}
                  {...register('street', { required: t('common.required') })}
                  error={!!errors.street}
                  helperText={errors.street?.message}
                />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <TextField
                  fullWidth
                  label={t('addresses.building')}
                  {...register('building')}
                />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <TextField
                  fullWidth
                  label={t('addresses.floor')}
                  {...register('floor')}
                />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <TextField
                  fullWidth
                  label={t('addresses.apartment')}
                  {...register('apartment')}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label={t('addresses.phone')}
                  {...register('phone', { required: t('common.required') })}
                  error={!!errors.phone}
                  helperText={errors.phone?.message}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FormControl fullWidth>
                  <InputLabel>{t('addresses.zone')}</InputLabel>
                  <Select
                    label={t('addresses.zone')}
                    {...register('zone')}
                    defaultValue=""
                  >
                    <MenuItem value="">
                      <em>{t('common.none')}</em>
                    </MenuItem>
                    {zones.map((zone) => {
                      const zoneId = zone._id || zone.id;
                      return (
                        <MenuItem key={zoneId} value={zoneId}>
                          {zone.name}
                        </MenuItem>
                      );
                    })}
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FormControlLabel
                  control={<Checkbox {...register('isDefault')} />}
                  label={t('addresses.isDefault')}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogOpen(false)}>{t('common.cancel')}</Button>
            <Button type="submit" variant="contained" disabled={saving}>
              {saving ? t('common.saving') : t('common.save')}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <ConfirmDialog
        open={!!deleteTarget}
        title={t('addresses.deleteTitle')}
        message={t('addresses.deleteConfirm')}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </Container>
  );
}
