import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Box, Typography, Button } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'

export default function NotFoundPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="60vh"
      textAlign="center"
    >
      <Typography variant="h1" fontWeight="bold" color="text.disabled" sx={{ fontSize: { xs: 96, md: 160 } }}>
        404
      </Typography>
      <Typography variant="h5" color="text.secondary" gutterBottom>
        {t('notFound.title')}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        {t('notFound.message')}
      </Typography>
      <Button variant="contained" startIcon={<HomeIcon />} onClick={() => navigate('/')}>
        {t('notFound.goHome')}
      </Button>
    </Box>
  )
}
