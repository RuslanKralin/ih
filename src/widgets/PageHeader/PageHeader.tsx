import { Link } from 'react-router-dom'
import { observer } from 'mobx-react-lite'
import { Box, Breadcrumbs, Grid, IconButton, Link as MuiLink, Typography } from '@mui/material'
import { AiOutlineHome } from 'react-icons/ai'

import { ROUTES } from 'shared/consts'
import { Helmet, HelmetProvider } from 'react-helmet-async'

interface Props {
  pageName: string
  children?: JSX.Element | null
  breadcrumbs?: { to?: string; text: string }[]
}

const PageHeader = ({ pageName, children, breadcrumbs }: Props) => {
  return (
    <HelmetProvider>
      <Helmet>
        <title>{pageName}</title>
        <meta name="description" content={pageName} />
      </Helmet>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 8,
          '@media(max-width: 600px)': {
            flexDirection: 'column',
            gap: 2,
            mb: 4
          }
        }}
      >
        <Box>
          <Typography
            variant="h3"
            color="text.primary"
            sx={{
              '@media(max-width: 1600px)': {
                fontSize: '1.8rem'
              }
            }}
          >
            {pageName}
          </Typography>

          <Breadcrumbs
            aria-label="breadcrumb"
            separator={
              <Box
                sx={{
                  width: '4px',
                  height: '4px',
                  backgroundColor: 'text.secondary',
                  borderRadius: 50
                }}
              />
            }
          >
            <MuiLink
              component={Link}
              underline="hover"
              variant="body2"
              color="text.primary"
              to={ROUTES.DEFAULT}
            >
              <IconButton
                sx={{
                  color: 'rgb(160, 174, 192)',
                  fontSize: 16,
                  '&.MuiButtonBase-root:hover': {
                    bgcolor: 'transparent'
                  }
                }}
              >
                <AiOutlineHome />
              </IconButton>
            </MuiLink>

            {breadcrumbs?.map((item) =>
              item.to ? (
                <MuiLink
                  component={Link}
                  underline="hover"
                  variant="h6"
                  color="text.primary"
                  to={item.to}
                  key={item.to}
                >
                  {item.text}
                </MuiLink>
              ) : (
                <Typography key={item.to} variant="body2" color="text.secondary">
                  {item.text}
                </Typography>
              )
            )}
          </Breadcrumbs>
        </Box>
        {children}
      </Box>
    </HelmetProvider>
  )
}

export default observer(PageHeader)
