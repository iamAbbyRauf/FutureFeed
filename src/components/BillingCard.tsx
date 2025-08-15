import * as React from 'react'
import {
  Badge,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import CancelRoundedIcon from '@mui/icons-material/CancelRounded'

export type Price = {
  amount: number
  currency: string
  cadence: 'mo' | 'yr'
}

export type Feature = {
  label: string
  included: boolean
}

export type BillingCardProps = {
  planName: string
  price: Price
  features: Feature[]
  highlighted?: boolean
  badge?: string
  onSelect?: (plan: { planName: string }) => void
  buttonLabel?: string
  className?: string
  selected?: boolean
}

export function BillingCard({
  planName,
  price,
  features,
  highlighted = false,
  badge,
  onSelect,
  buttonLabel = 'Select Plan',
  className,
  selected = false,
}: BillingCardProps) {
  const headerId = React.useId()
  const descriptionId = React.useId()

  return (
    <Badge
      color="secondary"
      badgeContent={badge}
      invisible={!badge}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      overlap="rectangular"
      sx={{
        '& .MuiBadge-badge': {
          px: 1.25,
          py: 0.5,
          borderRadius: 999,
          fontWeight: 600,
          top: 10,
          right: 10,
        },
      }}
    >
      <Card
        role="radio"
        aria-labelledby={headerId}
        aria-describedby={descriptionId}
        className={className}
        tabIndex={0}
        aria-checked={selected}
        onClick={() => onSelect?.({ planName })}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelect?.({ planName })
          }
        }}
        sx={{
          width: { xs: '100%', sm: 320 },
          position: 'relative',
          cursor: 'pointer',
          borderRadius: 3,
          backgroundColor: 'background.paper',
          overflow: 'hidden',
          transform: selected ? 'translateY(-4px) scale(1.01)' : undefined,
          boxShadow: selected
            ? '0 10px 20px rgba(2,6,23,0.16), 0 6px 10px rgba(2,6,23,0.12)'
            : undefined,
          transition:
            'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease, background 300ms ease',
          ':hover': {
            transform: 'translateY(-6px) scale(1.01)',
            boxShadow:
              '0 12px 24px rgba(2,6,23,0.18), 0 8px 14px rgba(2,6,23,0.14)',
          },
          ':focus-visible': {
            outline: '3px solid rgba(99,102,241,0.4)',
            outlineOffset: 2,
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            padding: '2px',
            background: selected
              ? 'linear-gradient(135deg, #8B5CF6, #06B6D4)'
              : 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(6,182,212,0.3))',
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            pointerEvents: 'none',
            transition: 'background 300ms ease',
          },
          '&:hover::before': {
            background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)',
          },
        }}
      >
        <CardHeader
          title={
            <Typography id={headerId} variant="h5" component="h2">
              {planName}
            </Typography>
          }
          subheader={
            <Stack direction="row" alignItems="baseline" spacing={1}>
              <Typography variant="h3" component="p" sx={{ fontWeight: 800 }}>
                {new Intl.NumberFormat(undefined, {
                  style: 'currency',
                  currency: price.currency,
                  maximumFractionDigits: 0,
                }).format(price.amount)}
              </Typography>
              <Typography color="text.secondary">/{price.cadence}</Typography>
            </Stack>
          }
          sx={{
            pb: 0,
            '& .MuiCardHeader-subheader': { mt: 1 },
          }}
        />
        <CardContent>
          <Typography id={descriptionId} variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Includes:
          </Typography>
          <List dense aria-label={`${planName} features`} sx={{ py: 0 }}>
            {features.map((f, idx) => (
              <ListItem key={`${f.label}-${idx}`} sx={{ py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 28 }}>
                  {f.included ? (
                    <CheckCircleRoundedIcon color="success" fontSize="small" aria-hidden />
                  ) : (
                    <CancelRoundedIcon color="disabled" fontSize="small" aria-hidden />
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={f.label}
                  primaryTypographyProps={{
                    color: f.included ? 'text.primary' : 'text.secondary',
                  }}
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
        <Box sx={{ px: 2.5 }}>
          <Divider />
        </Box>
        <CardActions sx={{ p: 2.5, pt: 2 }}>
          <Button
            fullWidth
            variant={selected ? 'contained' : 'outlined'}
            color={selected ? 'primary' : 'secondary'}
            aria-label={`${buttonLabel}: ${planName}`}
            onClick={(e) => {
              e.stopPropagation()
              onSelect?.({ planName })
            }}
            endIcon={selected ? <CheckCircleRoundedIcon fontSize="small" /> : undefined}
          >
            {selected ? 'Selected' : buttonLabel}
          </Button>
        </CardActions>
      </Card>
    </Badge>
  )
}


