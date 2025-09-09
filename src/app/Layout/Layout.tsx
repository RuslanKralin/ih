import { useMemo, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Box, Container, IconButton, useTheme } from '@mui/material'

import { HiMenuAlt1 } from 'react-icons/hi'
import { IoMdClose } from 'react-icons/io'

import { NavBar } from 'widgets'
import { ROUTES } from 'shared/consts'

function Layout() {
  const [isBurgerMenuOpen, setIsBurgerMenuOpen] = useState(false)
  const location = useLocation()
  const theme = useTheme()

  const maxWidth = useMemo(() => {
    const allowedPaths = [
      ROUTES.DEFAULT,
      ROUTES.DIRECTORY,
      ROUTES.STUDENTS,
      ROUTES.TEACHERS,
      ROUTES.SEMESTERS
    ]

    return allowedPaths.some((path) => location.pathname.includes(path)) ? false : 'lg'
  }, [])

  return (
    <Box
      sx={{
        display: 'flex',
        backgroundColor: '#fff',
        height: '100%',
        overflowX: 'hidden'
      }}
    >
      <IconButton
        size="small"
        sx={{
          display: 'block',
          position: 'absolute',
          top: '1%',
          right: '5%',
          p: 0,
          m: 0
        }}
        onClick={() => setIsBurgerMenuOpen(!isBurgerMenuOpen)}
      >
        {isBurgerMenuOpen ? (
          <Box
            sx={{
              p: 1,
              backgroundColor: theme.palette.grey[400],
              borderRadius: '4px',
              transition: 'background-color 0.2s ease-in-out',
              '&:hover': {
                backgroundColor: theme.palette.grey[300]
              }
            }}
          >
            <IoMdClose
              size={25}
              color={theme.palette.primary.main}
              style={{
                display: 'block',
                margin: 0,
                padding: 0
              }}
            />
          </Box>
        ) : (
          <Box
            sx={{
              p: 1,
              backgroundColor: theme.palette.grey[400],
              borderRadius: '4px',
              transition: 'background-color 0.2s ease-in-out',
              '&:hover': {
                backgroundColor: theme.palette.grey[300]
              }
            }}
          >
            <HiMenuAlt1
              size={25}
              color={theme.palette.primary.main}
              style={{
                display: 'block',
                margin: 0,
                padding: 0
              }}
            />
          </Box>
        )}
      </IconButton>
      <Box
        sx={{
          // width: '260px',
          // height: '100%',
          '@media (max-width: 1980px)': {
            width: 'auto',
            height: 'auto'
          }
        }}
      >
        <Box sx={{ height: '100vh', overflow: 'auto' }}>
          <NavBar isBurgerMenuOpen={isBurgerMenuOpen} setIsBurgerMenuOpen={setIsBurgerMenuOpen} />
        </Box>
      </Box>

      <Container
        component="main"
        maxWidth={maxWidth}
        sx={{
          flexGrow: 1,
          py: 7,
          px: 4,
          '@media (max-width: 600px)': {
            px: 2
          }
        }}
      >
        <Outlet />
      </Container>
    </Box>
  )
}

export default Layout
