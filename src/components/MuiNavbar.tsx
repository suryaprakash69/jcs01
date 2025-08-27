import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
  Menu,
  MenuItem,
  Chip,
  Avatar,
  Fade,
  Slide,
  useScrollTrigger,
  Container,
  Paper,
  Divider,
  Stack,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  KeyboardArrowDown,
  Dashboard,
  Star,
  School,
  Work,
  Language,
  Campaign,
  Phone,
  Email,
  Notifications,
  AccountCircle,
} from '@mui/icons-material';

interface ElevationScrollProps {
  children: React.ReactElement;
}

function ElevationScroll({ children }: ElevationScrollProps) {
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
  });

  return React.cloneElement(children, {
    elevation: trigger ? 8 : 0,
    sx: {
      ...children.props.sx,
      backgroundColor: trigger ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderBottom: trigger ? '1px solid rgba(0, 0, 0, 0.08)' : '1px solid rgba(255, 255, 255, 0.1)',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: trigger ? '0 8px 32px rgba(0, 0, 0, 0.12)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
    },
  });
}

const MuiNavbar: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesAnchor, setServicesAnchor] = useState<null | HTMLElement>(null);
  const [profileAnchor, setProfileAnchor] = useState<null | HTMLElement>(null);

  const navItems = [
    { label: 'Home', path: '/' },
    { 
      label: 'Services', 
      path: '/services',
      hasDropdown: true,
      dropdownItems: [
        { 
          label: 'Education Consultancy', 
          path: '/services#education',
          icon: <School sx={{ fontSize: 20 }} />,
          description: 'Academic guidance and career planning'
        },
        { 
          label: 'Job Consultancy', 
          path: '/services#jobs',
          icon: <Work sx={{ fontSize: 20 }} />,
          description: 'Career transformation and placement'
        },
        { 
          label: 'Web Services', 
          path: '/services#web',
          icon: <Language sx={{ fontSize: 20 }} />,
          description: 'Modern web development solutions'
        },
        { 
          label: 'Digital Marketing', 
          path: '/services#marketing',
          icon: <Campaign sx={{ fontSize: 20 }} />,
          description: 'Online presence and brand growth'
        },
      ]
    },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleServicesClick = (event: React.MouseEvent<HTMLElement>) => {
    setServicesAnchor(event.currentTarget);
  };

  const handleServicesClose = () => {
    setServicesAnchor(null);
  };

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setProfileAnchor(event.currentTarget);
  };

  const handleProfileClose = () => {
    setProfileAnchor(null);
  };

  const isActive = (path: string) => location.pathname === path;

  const drawer = (
    <Box sx={{ width: 320, height: '100%', bgcolor: 'background.paper' }}>
      {/* Mobile Header */}
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        p: 3,
        background: 'linear-gradient(135deg, #3b82f6 0%, #14b8a6 100%)',
        color: 'white',
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar
            sx={{
              width: 40,
              height: 40,
              background: 'rgba(255, 255, 255, 0.2)',
              mr: 2,
            }}
          >
            <Star sx={{ color: 'white' }} />
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
              Jayam Consultant Services
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.9 }}>
              Premium Services
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Mobile Navigation */}
      <List sx={{ px: 2, py: 2 }}>
        {navItems.map((item) => (
          <ListItem key={item.path} disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              component={Link}
              to={item.path}
              onClick={handleDrawerToggle}
              sx={{
                borderRadius: 3,
                py: 2,
                px: 3,
                backgroundColor: isActive(item.path) ? 'primary.main' : 'transparent',
                color: isActive(item.path) ? 'primary.contrastText' : 'text.primary',
                '&:hover': {
                  backgroundColor: isActive(item.path) ? 'primary.dark' : 'action.hover',
                  transform: 'translateX(8px)',
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              {item.icon && (
                <Box sx={{ mr: 2, display: 'flex', alignItems: 'center' }}>
                  {item.icon}
                </Box>
              )}
              <ListItemText 
                primary={item.label}
                primaryTypographyProps={{ fontWeight: 600 }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider sx={{ mx: 2 }} />

      {/* Mobile Contact Info */}
      <Box sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: 'text.secondary' }}>
          Get In Touch
        </Typography>
        <Stack spacing={2}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar sx={{ bgcolor: 'primary.50', color: 'primary.main', width: 32, height: 32, mr: 2 }}>
              <Phone sx={{ fontSize: 16 }} />
            </Avatar>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                +91 12345 67890
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Call us anytime
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar sx={{ bgcolor: 'secondary.50', color: 'secondary.main', width: 32, height: 32, mr: 2 }}>
              <Email sx={{ fontSize: 16 }} />
            </Avatar>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                info@jayamconsultant.com
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Email support
              </Typography>
            </Box>
          </Box>
        </Stack>
      </Box>
    </Box>
  );

  return (
    <>
      <ElevationScroll>
        <AppBar 
          position="fixed" 
          sx={{ 
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          }}
        >
          <Container maxWidth="xl">
            <Toolbar sx={{ 
              px: { xs: 0, sm: 2 },
              py: 1.5,
              minHeight: { xs: 70, sm: 80 },
            }}>
              {/* Logo */}
              <Box 
                component={Link} 
                to="/" 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  textDecoration: 'none',
                  mr: 'auto',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'scale(1.05)',
                  }
                }}
              >
                <Paper
                  elevation={4}
                  sx={{
                    width: 50,
                    height: 50,
                    background: 'linear-gradient(135deg, #3b82f6 0%, #14b8a6 50%, #8b5cf6 100%)',
                    borderRadius: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 2,
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.1) 100%)',
                      animation: 'shimmer 3s infinite',
                    },
                    '@keyframes shimmer': {
                      '0%': { transform: 'translateX(-100%)' },
                      '100%': { transform: 'translateX(100%)' },
                    },
                  }}
                >
                  <Star sx={{ color: 'white', fontSize: 28, zIndex: 1 }} />
                </Paper>
                <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                  <Typography 
                    variant="h5" 
                    sx={{ 
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #3b82f6 0%, #14b8a6 50%, #8b5cf6 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      lineHeight: 1.2,
                      letterSpacing: '-0.5px',
                    }}
                  >
                    Jayam Consultant Services
                  </Typography>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: 'text.secondary',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                    }}
                  >
                    Premium Services
                  </Typography>
                </Box>
              </Box>

              {/* Mobile Menu Button */}
              {isMobile && (
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{
                    color: 'text.primary',
                    bgcolor: 'action.hover',
                    '&:hover': {
                      bgcolor: 'primary.50',
                      transform: 'scale(1.1)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <MenuIcon />
                </IconButton>
              )}

              {/* Desktop Navigation */}
              {!isMobile && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {navItems.map((item) => (
                    <Box key={item.path}>
                      {item.hasDropdown ? (
                        <>
                          <Button
                            onClick={handleServicesClick}
                            endIcon={<KeyboardArrowDown sx={{ 
                              transform: Boolean(servicesAnchor) ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.3s ease',
                            }} />}
                            sx={{
                              color: isActive(item.path) ? 'primary.main' : 'text.primary',
                              fontWeight: isActive(item.path) ? 700 : 600,
                              px: 3,
                              py: 1.5,
                              borderRadius: 3,
                              backgroundColor: isActive(item.path) ? 'primary.50' : 'transparent',
                              border: '2px solid transparent',
                              '&:hover': {
                                backgroundColor: 'action.hover',
                                borderColor: 'primary.200',
                                transform: 'translateY(-2px)',
                                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.15)',
                              },
                              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            }}
                          >
                            {item.label}
                          </Button>
                          <Menu
                            anchorEl={servicesAnchor}
                            open={Boolean(servicesAnchor)}
                            onClose={handleServicesClose}
                            TransitionComponent={Fade}
                            sx={{
                              '& .MuiPaper-root': {
                                borderRadius: 3,
                                mt: 1,
                                minWidth: 320,
                                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                                border: '1px solid rgba(0, 0, 0, 0.05)',
                                overflow: 'visible',
                                '&::before': {
                                  content: '""',
                                  position: 'absolute',
                                  top: -8,
                                  left: '50%',
                                  transform: 'translateX(-50%)',
                                  width: 16,
                                  height: 16,
                                  bgcolor: 'background.paper',
                                  border: '1px solid rgba(0, 0, 0, 0.05)',
                                  borderBottom: 'none',
                                  borderRight: 'none',
                                  transform: 'translateX(-50%) rotate(45deg)',
                                },
                              },
                            }}
                          >
                            {item.dropdownItems?.map((dropdownItem, index) => (
                              <MenuItem
                                key={dropdownItem.path}
                                component={Link}
                                to={dropdownItem.path}
                                onClick={handleServicesClose}
                                sx={{
                                  py: 2,
                                  px: 3,
                                  borderRadius: 2,
                                  mx: 1,
                                  my: 0.5,
                                  '&:hover': {
                                    backgroundColor: 'primary.50',
                                    transform: 'translateX(8px)',
                                  },
                                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                }}
                              >
                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                  <Avatar
                                    sx={{
                                      bgcolor: 'primary.100',
                                      color: 'primary.main',
                                      width: 40,
                                      height: 40,
                                      mr: 2,
                                    }}
                                  >
                                    {dropdownItem.icon}
                                  </Avatar>
                                  <Box sx={{ flex: 1 }}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                                      {dropdownItem.label}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                      {dropdownItem.description}
                                    </Typography>
                                  </Box>
                                </Box>
                              </MenuItem>
                            ))}
                          </Menu>
                        </>
                      ) : (
                        <Button
                          component={Link}
                          to={item.path}
                          startIcon={item.icon}
                          sx={{
                            color: isActive(item.path) ? 'white' : 'text.primary',
                            fontWeight: isActive(item.path) ? 700 : 600,
                            px: 3,
                            py: 1.5,
                            borderRadius: 3,
                            backgroundColor: isActive(item.path) ? 'primary.main' : 'transparent',
                            border: '2px solid transparent',
                            '&:hover': {
                              backgroundColor: isActive(item.path) ? 'primary.dark' : 'action.hover',
                              borderColor: isActive(item.path) ? 'primary.dark' : 'primary.200',
                              transform: 'translateY(-2px)',
                              boxShadow: isActive(item.path) 
                                ? '0 8px 25px rgba(59, 130, 246, 0.4)' 
                                : '0 4px 12px rgba(59, 130, 246, 0.15)',
                            },
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                          }}
                        >
                          {item.label}
                        </Button>
                      )}
                    </Box>
                  ))}
                  
                  {/* CTA Button */}
                  <Button
                    component={Link}
                    to="/contact"
                    variant="contained"
                    sx={{
                      ml: 2,
                      background: 'linear-gradient(135deg, #3b82f6 0%, #14b8a6 100%)',
                      color: 'white',
                      borderRadius: 3,
                      px: 4,
                      py: 1.5,
                      fontWeight: 700,
                      textTransform: 'none',
                      boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)',
                      border: '2px solid transparent',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #2563eb 0%, #0d9488 100%)',
                        transform: 'translateY(-3px) scale(1.05)',
                        boxShadow: '0 8px 25px rgba(59, 130, 246, 0.6)',
                        borderColor: 'rgba(255, 255, 255, 0.3)',
                      },
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                    Get Started
                  </Button>
                </Box>
              )}
            </Toolbar>
          </Container>
        </AppBar>
      </ElevationScroll>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 320,
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default MuiNavbar;