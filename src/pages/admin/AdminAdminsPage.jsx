import { useState, useEffect, useCallback } from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import {
  Box, Typography, TextField, Button, IconButton, Chip, Stack,
  TableContainer, Paper, Dialog, DialogTitle, DialogContent,
  DialogActions, Checkbox, FormControlLabel, Pagination,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import BlockIcon from '@mui/icons-material/Block'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { toast } from 'react-toastify'
import axiosInstance from '../../services/axios'
import DataTable from '../../components/common/DataTable'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import Loading from '../../components/common/Loading'
import EmptyState from '../../components/common/EmptyState'
import ErrorState from '../../components/common/ErrorState'

export default function AdminAdminsPage() {
  const { t } = useTranslation()
  const currentUser = useSelector((state) => state.auth.user)
  const [admins, setAdmins] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingAdmin, setEditingAdmin] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', password: '', active: true,
  })
  const limit = 10
  const totalPages = Math.ceil(total / limit) || 1

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await axiosInstance.get('/admin/admins', { params: { page, limit } })
      const data = res.data
      setAdmins(data.admins || data.items || data.data || [])
      setTotal(data.total || 0)
    } catch (err) {
      setError(err.response?.data?.message || err.message || t('common.error'))
    }
    setLoading(false)
  }, [page, limit, t])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const openCreateDialog = () => {
    setEditingAdmin(null)
    setFormData({ firstName: '', lastName: '', email: '', password: '', active: true })
    setDialogOpen(true)
  }

  const openEditDialog = (admin) => {
    setEditingAdmin(admin)
    setFormData({
      firstName: admin.firstName || '',
      lastName: admin.lastName || '',
      email: admin.email || '',
      password: '',
      active: admin.active ?? true,
    })
    setDialogOpen(true)
  }

  const handleFormChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim()) {
      toast.error(t('common.error'))
      return
    }
    try {
      if (editingAdmin) {
        const payload = { firstName: formData.firstName, lastName: formData.lastName, email: formData.email }
        if (formData.password) payload.password = formData.password
        await axiosInstance.put(`/admin/admins/${editingAdmin._id || editingAdmin.id}`, payload)
        toast.success(t('common.success'))
      } else {
        if (!formData.password) {
          toast.error(t('common.error'))
          return
        }
        await axiosInstance.post('/admin/admins', formData)
        toast.success(t('common.success'))
      }
      setDialogOpen(false)
      fetchData()
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || t('common.error'))
    }
  }

  const handleToggleStatus = async (admin) => {
    try {
      await axiosInstance.patch(`/auth/users/${admin._id || admin.id}/status`)
      toast.success(t('common.success'))
      fetchData()
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || t('common.error'))
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await axiosInstance.delete(`/admin/admins/${deleteTarget._id || deleteTarget.id}`)
      toast.success(t('common.success'))
      setDeleteTarget(null)
      fetchData()
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || t('common.error'))
      setDeleteTarget(null)
    }
  }

  const isSelf = (admin) => {
    const currentId = currentUser?._id || currentUser?.id
    return currentId === (admin._id || admin.id)
  }

  const columns = [
    {
      id: 'name',
      label: t('common.name'),
      render: (row) => `${row.firstName || ''} ${row.lastName || ''}`.trim() || '-',
    },
    {
      id: 'email',
      label: t('admins.email'),
      render: (row) => row.email || '-',
    },
    {
      id: 'role',
      label: t('users.role'),
      render: (row) => (
        <Chip label={row.role || 'admin'} size="small" color="primary" />
      ),
    },
    {
      id: 'active',
      label: t('common.status'),
      render: (row) => (
        <Chip
          label={row.active ? t('users.active') : t('users.inactive')}
          color={row.active ? 'success' : 'error'}
          size="small"
        />
      ),
    },
    {
      id: 'actions',
      label: t('common.actions'),
      render: (row) => (
        <Stack direction="row" spacing={1}>
          <IconButton size="small" color="primary" onClick={() => openEditDialog(row)}>
            <EditIcon />
          </IconButton>
          <IconButton
            size="small"
            color={row.active ? 'error' : 'success'}
            onClick={() => handleToggleStatus(row)}
          >
            {row.active ? <BlockIcon /> : <CheckCircleIcon />}
          </IconButton>
          {!isSelf(row) && (
            <IconButton size="small" color="error" onClick={() => setDeleteTarget(row)}>
              <DeleteIcon />
            </IconButton>
          )}
        </Stack>
      ),
    },
  ]

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">{t('admins.title')}</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openCreateDialog}>
          {t('admins.create')}
        </Button>
      </Stack>
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState message={error} onRetry={fetchData} />
      ) : admins.length === 0 ? (
        <EmptyState message={t('admins.noAdmins')} />
      ) : (
        <>
          <TableContainer component={Paper}>
            <DataTable columns={columns} rows={admins} loading={false} />
          </TableContainer>
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Pagination count={totalPages} page={page} onChange={(_, v) => setPage(v)} color="primary" />
            </Box>
          )}
        </>
      )}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>{editingAdmin ? t('admins.edit') : t('admins.create')}</DialogTitle>
          <DialogContent dividers>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                label={t('admins.firstName')}
                fullWidth
                size="small"
                value={formData.firstName}
                onChange={handleFormChange('firstName')}
                required
              />
              <TextField
                label={t('admins.lastName')}
                fullWidth
                size="small"
                value={formData.lastName}
                onChange={handleFormChange('lastName')}
                required
              />
              <TextField
                label={t('admins.email')}
                fullWidth
                size="small"
                type="email"
                value={formData.email}
                onChange={handleFormChange('email')}
                required
              />
              <TextField
                label={t('admins.password')}
                fullWidth
                size="small"
                type="password"
                value={formData.password}
                onChange={handleFormChange('password')}
                placeholder={editingAdmin ? t('common.optional') : ''}
                required={!editingAdmin}
              />
              <FormControlLabel
                control={<Checkbox checked={formData.active} onChange={handleFormChange('active')} />}
                label={t('users.active')}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogOpen(false)}>{t('common.cancel')}</Button>
            <Button type="submit" variant="contained">{t('common.save')}</Button>
          </DialogActions>
        </form>
      </Dialog>
      <ConfirmDialog
        open={!!deleteTarget}
        title={t('admins.delete')}
        message={t('admins.deleteConfirm')}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </Box>
  )
}
