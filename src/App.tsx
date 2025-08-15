import * as React from 'react'
import { CssBaseline, Container, Stack, Typography, Snackbar, Alert, Box, useMediaQuery } from '@mui/material'
import { ThemeProvider, useTheme } from '@mui/material/styles'
import { lightTheme } from './theme'
import { BillingCard, BillingCardProps } from './components/BillingCard'

const demoPlans: BillingCardProps[] = [
  {
    planName: 'Starter',
    price: { amount: 0, currency: 'USD', cadence: 'mo' },
    features: [
      { label: 'Up to 3 projects', included: true },
      { label: 'Community support', included: true },
      { label: 'Email reports', included: false },
    ],
    highlighted: false,
  },
  {
    planName: 'Pro',
    price: { amount: 24, currency: 'USD', cadence: 'mo' },
    features: [
      { label: 'Unlimited projects', included: true },
      { label: 'Priority support', included: true },
      { label: 'Email reports', included: true },
    ],
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    planName: 'Business',
    price: { amount: 79, currency: 'USD', cadence: 'mo' },
    features: [
      { label: 'Everything in Pro', included: true },
      { label: 'SSO & SCIM', included: true },
      { label: 'Dedicated success manager', included: true },
    ],
    highlighted: false,
  },
]

export function App() {
  const [selectedPlan, setSelectedPlan] = React.useState<string>('Pro')
  const [snackOpen, setSnackOpen] = React.useState(false)
  const [snackPlan, setSnackPlan] = React.useState<string>('Pro')
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'))

  const handleSelect = (planName: string) => {
    setSelectedPlan(planName)
    setSnackPlan(planName)
    setSnackOpen(true)
  }

  const handleKeyNav = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const plans = demoPlans.map((p) => p.planName)
    const index = plans.indexOf(selectedPlan)
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      const next = plans[(index + 1) % plans.length]
      handleSelect(next)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      const prev = plans[(index - 1 + plans.length) % plans.length]
      handleSelect(prev)
    }
  }
  return (
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 6 } }}>
        <Stack spacing={4} alignItems="center">
          <Typography component="h1" variant="h3" sx={{ textAlign: 'center' }}>
            Choose your plan
          </Typography>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={{ xs: 2.5, sm: 3 }}
            sx={{ width: '100%' }}
            alignItems={{ xs: 'stretch', md: 'flex-start' }}
            justifyContent={{ xs: 'stretch', md: 'center' }}
            role="radiogroup"
            aria-label="Plans"
            onKeyDown={handleKeyNav}
          >
            {demoPlans.map((plan) => {
              const isSelected = selectedPlan === plan.planName
              return (
                <BillingCard
                  key={plan.planName}
                  {...plan}
                  selected={isSelected}
                  onSelect={(p) => handleSelect(p.planName)}
                />
              )
            })}
          </Stack>
        </Stack>
      </Container>
      <Snackbar
        open={snackOpen}
        onClose={() => setSnackOpen(false)}
        autoHideDuration={2200}
        anchorOrigin={{ vertical: 'top', horizontal: isDesktop ? 'right' : 'center' }}
        TransitionProps={{
          onEnter: (node) => {
            node.style.opacity = '0'
            node.style.transform = isDesktop
              ? 'translate(12px, -12px) scale(0.98)'
              : 'translateY(-12px) scale(0.98)'
            requestAnimationFrame(() => {
              node.style.transition = 'transform 320ms cubic-bezier(0.22,1,0.36,1), opacity 320ms ease'
              node.style.transform = 'translate(0, 0) scale(1)'
              node.style.opacity = '1'
            })
          },
        }}
        sx={{
          mt: isDesktop ? 2 : 1,
          mr: isDesktop ? 2 : 0,
        }}
      >
        <Alert
          elevation={6}
          variant="filled"
          severity="success"
          onClose={() => setSnackOpen(false)}
          icon={false}
          sx={{
            background:
              'linear-gradient(135deg, rgba(124,58,237,0.95), rgba(6,182,212,0.95))',
            color: 'common.white',
            boxShadow:
              '0 10px 20px rgba(2,6,23,0.16), 0 6px 10px rgba(2,6,23,0.12)',
          }}
        >
          <Box component="span" sx={{ fontWeight: 800 }}>
            {snackPlan}
          </Box>{' '}
          plan selected
        </Alert>
      </Snackbar>
    </ThemeProvider>
  )
}



