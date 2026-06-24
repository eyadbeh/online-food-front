import { useState, useEffect, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Box, Typography, TextField, Button, IconButton, Chip, Stack,
  TableContainer, Paper, Dialog, DialogTitle, DialogContent,
  DialogActions, Checkbox, FormControlLabel, Pagination,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import SearchIcon from '@mui/icons-material/Search'
import { toast } from 'react-toastify'
import axiosInstance from '../../services/axios'
import DataTable from '../../components/common/DataTable'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import Loading from '../../components/common/Loading'
import EmptyState from '../../components/common/EmptyState'
import ErrorState from '../../components/common/ErrorState'

export default function AdminKnowledgeBasePage() {
  const { t } = useTranslation()
  const [entries, setEntries] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingEntry, setEditingEntry] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [formData, setFormData] = useState({ title: '', content: '', active: true })
  const limit = 10
  const totalPages = Math.ceil(total / limit) || 1

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500)
    return () => clearTimeout(timer)
  }, [search])

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = { page, limit }
      if (debouncedSearch) params.search = debouncedSearch
      const res = await axiosInstance.get('/admin/knowledge-base', { params })
      const data = res.data
      setEntries(data.entries || data.items || data.data || [])
      setTotal(data.total || 0)
    } catch (err) {
      setError(err.response?.data?.message || err.message || t('common.error'))
    }
    setLoading(false)
  }, [page, limit, debouncedSearch, t])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    setPage(1)
  }, [debouncedSearch])

  const openCreateDialog = () => {
    setEditingEntry(null)
    setFormData({ title: '', content: '', active: true })
    setDialogOpen(true)
  }

  const openEditDialog = (entry) => {
    setEditingEntry(entry)
    setFormData({
      title: entry.title || '',
      content: entry.content || '',
      active: entry.active ?? true,
    })
    setDialogOpen(true)
  }

  const handleFormChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.content.trim()) {
      toast.error(t('common.error'))
      return
    }
    try {
      if (editingEntry) {
        await axiosInstance.put(`/admin/knowledge-base/${editingEntry._id || editingEntry.id}`, formData)
        toast.success(t('common.success'))
      } else {
        await axiosInstance.post('/admin/knowledge-base', formData)
        toast.success(t('common.success'))
      }
      setDialogOpen(false)
      fetchData()
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || t('common.error'))
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await axiosInstance.delete(`/admin/knowledge-base/${deleteTarget._id || deleteTarget.id}`)
      toast.success(t('common.success'))
      setDeleteTarget(null)
      fetchData()
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || t('common.error'))
      setDeleteTarget(null)
    }
  }

  const columns = [
    {
      id: 'title',
      label: t('knowledgeBase.titleField'),
      render: (row) => row.title || '-',
    },
    {
      id: 'content',
      label: t('knowledgeBase.content'),
      render: (row) =>
        row.content?.length > 100 ? `${row.content.slice(0, 100)}...` : (row.content || '-'),
    },
    {
      id: 'active',
      label: t('common.status'),
      render: (row) => (
        <Chip
          label={row.active ? t('knowledgeBase.active') : t('knowledgeBase.inactive')}
          color={row.active ? 'success' : 'default'}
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
          <IconButton size="small" color="error" onClick={() => setDeleteTarget(row)}>
            <DeleteIcon />
          </IconButton>
        </Stack>
      ),
    },
  ]

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">{t('knowledgeBase.title')}</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openCreateDialog}>
          {t('knowledgeBase.create')}
        </Button>
      </Stack>
      <TextField
        size="small"
        placeholder={t('common.search')}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{ startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} /> }}
        sx={{ mb: 3 }}
      />
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState message={error} onRetry={fetchData} />
      ) : entries.length === 0 ? (
        <EmptyState message={t('knowledgeBase.noEntries')} />
      ) : (
        <>
          <TableContainer component={Paper}>
            <DataTable columns={columns} rows={entries} loading={false} />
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
          <DialogTitle>{editingEntry ? t('knowledgeBase.edit') : t('knowledgeBase.create')}</DialogTitle>
          <DialogContent dividers>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                label={t('knowledgeBase.titleField')}
                fullWidth
                size="small"
                value={formData.title}
                onChange={handleFormChange('title')}
                required
              />
              <TextField
                label={t('knowledgeBase.content')}
                fullWidth
                size="small"
                multiline
                rows={5}
                value={formData.content}
                onChange={handleFormChange('content')}
                required
              />
              <FormControlLabel
                control={<Checkbox checked={formData.active} onChange={handleFormChange('active')} />}
                label={t('knowledgeBase.active')}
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
        title={t('knowledgeBase.delete')}
        message={t('knowledgeBase.deleteConfirm')}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </Box>
  )
}
