import { useState, useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Box, TextField, Button, Typography, Alert, Divider, CircularProgress,
} from '@mui/material'
import GoogleIcon from '@mui/icons-material/Google'
import GitHubIcon from '@mui/icons-material/GitHub'
import { loginUser, googleLoginUser } from '../../store/authSlice'

const schema = yup.object().shape({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().required('Password is required'),
})

const GOOGLE_CLIENT_ID = '979345117664-7fuq00jdief8e2cqb9mtr80ueh697klq.apps.googleusercontent.com'
const GITHUB_CLIENT_ID = 'Ov23liIR122B5BaJhRQC'
const GITHUB_REDIRECT_URI = window.location.origin + '/auth/github/callback'

export default function LoginPage() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, isAuthenticated, user } = useSelector((state) => state.auth)
  const [submitError, setSubmitError] = useState(null)
  const [oauthLoading, setOauthLoading] = useState(null)
  const googleBtnRef = useRef(null)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  })

  useEffect(() => {
    if (isAuthenticated) navigate(user?.role === 'admin' ? '/admin' : '/', { replace: true })
  }, [isAuthenticated, user, navigate])

  // Load Google Identity Services
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    document.body.appendChild(script)
    return () => { document.body.removeChild(script) }
  }, [])

  const errMsg = typeof error === 'string' ? error : error?.message || submitError || ''

  const onSubmit = (data) => { setSubmitError(null); dispatch(loginUser(data)) }

  const handleGoogleLogin = () => {
    setSubmitError(null)
    setOauthLoading('google')
    if (window.google?.accounts?.id) {
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: (response) => {
          if (response?.credential) {
            dispatch(googleLoginUser(response.credential))
          } else {
            setOauthLoading(null)
            setSubmitError('Google login failed')
          }
        },
      })
      window.google.accounts.id.prompt()
    } else {
      setOauthLoading(null)
      setSubmitError('Google Sign-In library not loaded. Please refresh and try again.')
    }
  }

  const handleGithubLogin = () => {
    setSubmitError(null)
    setOauthLoading('github')
    const url = `https://github.com/login/oauth/authorize?client_id=${GITHUB_CLIENT_ID}&redirect_uri=${encodeURIComponent(GITHUB_REDIRECT_URI)}&scope=user:email`
    window.location.href = url
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Typography variant="h5" fontWeight="bold" gutterBottom align="center">
        {t('auth.login')}
      </Typography>

      {errMsg && (
        <Alert severity="error" sx={{ mb: 2 }}>{errMsg}</Alert>
      )}

      <TextField
        fullWidth
        label={t('auth.email')}
        margin="normal"
        autoComplete="email"
        {...register('email')}
        error={!!errors.email}
        helperText={errors.email?.message}
      />
      <TextField
        fullWidth
        type="password"
        label={t('auth.password')}
        margin="normal"
        autoComplete="current-password"
        {...register('password')}
        error={!!errors.password}
        helperText={errors.password?.message}
      />

      <Box sx={{ textAlign: 'right', mb: 2 }}>
        <Typography variant="body2" component={Link} to="/forgot-password" sx={{ color: 'primary.main' }}>
          {t('auth.forgotPassword')}
        </Typography>
      </Box>

      <Button fullWidth variant="contained" type="submit" disabled={loading} sx={{ py: 1.5 }}>
        {loading ? <CircularProgress size={24} color="inherit" /> : t('auth.login')}
      </Button>

      <Box sx={{ textAlign: 'center', mt: 2 }}>
        <Typography variant="body2">
          {t('auth.noAccount')}{' '}
          <Typography variant="body2" component={Link} to="/register" sx={{ color: 'primary.main' }}>
            {t('auth.register')}
          </Typography>
        </Typography>
      </Box>

      <Divider sx={{ my: 3 }}>or</Divider>

      <Button
        fullWidth
        variant="outlined"
        startIcon={oauthLoading === 'google' ? <CircularProgress size={20} /> : <GoogleIcon />}
        disabled={!!oauthLoading}
        onClick={handleGoogleLogin}
        sx={{ mb: 1, py: 1.5 }}
      >
        {t('auth.loginWithGoogle')}
      </Button>

      <Button
        fullWidth
        variant="outlined"
        startIcon={oauthLoading === 'github' ? <CircularProgress size={20} /> : <GitHubIcon />}
        disabled={!!oauthLoading}
        onClick={handleGithubLogin}
        sx={{ py: 1.5 }}
      >
        {t('auth.loginWithGitHub')}
      </Button>
    </Box>
  )
}
