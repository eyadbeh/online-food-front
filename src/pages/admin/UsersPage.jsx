import { useState, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Box, Typography, TextField, Select, MenuItem, Chip, IconButton, TableContainer, Paper, Pagination, Stack } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import BlockIcon from '@mui/icons-material/Block'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { toast } from 'react-toastify'
import { fetchUsers, toggleUserStatus, updateUserRole } from '../../store/usersSlice'
import DataTable from '../../components/common/DataTable'

export default function UsersPage() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { items: users, total, limit, loading, error } = useSelector((state) => state.users)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const totalPages = Math.ceil(total / limit) || 1

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500)
    return () => clearTimeout(timer)
  }, [search])

  useEffect(() => {
    const params = { page, limit }
    if (debouncedSearch) params.search = debouncedSearch
    dispatch(fetchUsers(params))
  }, [dispatch, page, limit, debouncedSearch])

  const handleToggleStatus = useCallback(async (user) => {
    const userId = user._id || user.id
    const result = await dispatch(toggleUserStatus(userId))
    if (toggleUserStatus.fulfilled.match(result)) {
      toast.success(t('common.success'))
    } else {
      toast.error(t('common.error'))
    }
  }, [dispatch, t])

  const handleRoleChange = useCallback(async (userId, role) => {
    const result = await dispatch(updateUserRole({ userId, role }))
    if (updateUserRole.fulfilled.match(result)) {
      toast.success(t('common.success'))
    } else {
      toast.error(t('common.error'))
    }
  }, [dispatch, t])

  const columns = [
    { key: 'name', label: t('users.name'), render: (row) => `${row.firstName || ''} ${row.lastName || ''}`.trim() },
    { key: 'email', label: t('users.email') },
    { key: 'role', label: t('users.role'), render: (row) => <Chip label={row.role} size="small" color={row.role === 'admin' ? 'primary' : 'default'} /> },
    { key: 'active', label: t('users.status'), render: (row) => (
      <Chip label={row.active ? t('users.active') : t('users.inactive')} size="small" color={row.active ? 'success' : 'error'} />
    )},
    { key: 'actions', label: t('common.actions'), render: (row) => (
      <Stack direction="row" spacing={1}>
        <IconButton size="small" onClick={() => handleToggleStatus(row)} color={row.active ? 'error' : 'success'}>
          {row.active ? <BlockIcon /> : <CheckCircleIcon />}
        </IconButton>
        <Select
          size="small"
          value={row.role}
          onChange={(e) => handleRoleChange(row._id || row.id, e.target.value)}
          sx={{ minWidth: 100 }}
        >
          <MenuItem value="customer">Customer</MenuItem>
          <MenuItem value="admin">Admin</MenuItem>
        </Select>
      </Stack>
    )},
  ]

  return (
    <Box>
      <Typography variant="h4" gutterBottom>{t('users.title')}</Typography>
      <Stack direction="row" spacing={2} mb={3} alignItems="center">
        <TextField
          size="small"
          placeholder={t('common.search')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{ startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} /> }}
        />
      </Stack>
      <DataTable
        columns={columns}
        rows={users}
        loading={loading}
        error={error}
        emptyMessage={t('users.noUsers')}
        onRetry={() => dispatch(fetchUsers({ page, limit, search: debouncedSearch }))}
      />
      {totalPages > 1 && (
        <Stack direction="row" justifyContent="center" mt={3}>
          <Pagination count={totalPages} page={page} onChange={(_, p) => setPage(p)} color="primary" />
        </Stack>
      )}
    </Box>
  )
}
