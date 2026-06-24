import { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Box, Typography, CircularProgress } from '@mui/material'
import { githubLoginUser } from '../../store/authSlice'

export default function GitHubCallbackPage() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { isAuthenticated, error } = useSelector((state) => state.auth)
  const calledRef = useRef(false)

  useEffect(() => {
    if (calledRef.current) return
    const code = searchParams.get('code')
    if (!code) {
      navigate('/login', { replace: true })
      return
    }
    calledRef.current = true
    dispatch(githubLoginUser(code))
  }, [dispatch, searchParams, navigate])

  useEffect(() => {
    if (isAuthenticated) navigate('/', { replace: true })
  }, [isAuthenticated, navigate])

  useEffect(() => {
    if (error) navigate('/login', { replace: true, state: { error } })
  }, [error, navigate])

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 8 }}>
      <CircularProgress size={48} sx={{ mb: 3 }} />
      <Typography>{t('auth.completingLogin')}</Typography>
    </Box>
  )
}
