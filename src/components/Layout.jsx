import { Link, Outlet, useLocation } from 'react-router'
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import MuseumOutlinedIcon from '@mui/icons-material/MuseumOutlined'

const links = [
  { to: '/', label: 'Căutare' },
  { to: '/collections', label: 'Colecții' },
]

function Layout() {
  const location = useLocation()

  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ gap: 1.5 }}>
          <MuseumOutlinedIcon sx={{ color: 'gold.light', fontSize: 32 }} />
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" component="p" sx={{ lineHeight: 1.2 }}>
              Museum Gallery
            </Typography>
            <Typography
              variant="overline"
              component="p"
              sx={{
                display: { xs: 'none', sm: 'block' },
                color: 'gold.light',
                fontSize: '0.65rem',
                lineHeight: 1.5,
              }}
            >
              Colecția Art Institute of Chicago
            </Typography>
          </Box>
          <Box component="nav" aria-label="Navigare principală" sx={{ display: 'flex' }}>
            {links.map((link) => {
              const isActive = location.pathname === link.to

              return (
                <Button
                  key={link.to}
                  component={Link}
                  to={link.to}
                  color="inherit"
                  aria-current={isActive ? 'page' : undefined}
                  sx={{
                    borderRadius: 0,
                    borderBottom: '2px solid',
                    borderColor: isActive ? 'gold.light' : 'transparent',
                  }}
                >
                  {link.label}
                </Button>
              )
            })}
          </Box>
        </Toolbar>
      </AppBar>
      <Container component="main" sx={{ py: 5 }}>
        <Outlet />
      </Container>
    </>
  )
}

export default Layout