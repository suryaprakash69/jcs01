import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  TextField,
  IconButton,
  Avatar,
  Chip,
  Stack,
  Paper,
  Divider,
  Fade,
  Slide,
  useTheme,
  useMediaQuery,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Tabs,
  Tab,
  Card,
  CardContent,
  Collapse,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
  Email,
  Phone,
  LocationOn,
  ArrowForward,
  Star,
  Favorite,
  ExpandMore,
  ExpandLess,
  School,
  Work,
  Language,
  Campaign,
} from '@mui/icons-material';

const MuiFooter: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [selectedService, setSelectedService] = useState('');
  const [activeServiceTab, setActiveServiceTab] = useState(0);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [serviceChangeNotification, setServiceChangeNotification] = useState(false);

  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'About Us', path: '/about' },
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Contact', path: '/contact' },
  ];

  const services = [
    { 
      label: 'Education Consultancy', 
      path: '/services#education',
      icon: <School />,
      color: '#3b82f6',
      description: 'Academic guidance and career planning'
    },
    { 
      label: 'Job Consultancy', 
      path: '/services#jobs',
      icon: <Work />,
      color: '#14b8a6',
      description: 'Career transformation and job placement'
    },
    { 
      label: 'Web Services', 
      path: '/services#web',
      icon: <Language />,
      color: '#8b5cf6',
      description: 'Modern web development solutions'
    },
    { 
      label: 'Digital Marketing', 
      path: '/services#marketing',
      icon: <Campaign />,
      color: '#ec4899',
      description: 'Online presence and brand growth'
    },
  ];

  const socialLinks = [
    { icon: <Facebook />, href: '#', label: 'Facebook', color: '#1877f2' },
    { icon: <Twitter />, href: '#', label: 'Twitter', color: '#1da1f2' },
    { icon: <LinkedIn />, href: '#', label: 'LinkedIn', color: '#0077b5' },
    { icon: <Instagram />, href: '#', label: 'Instagram', color: '#e4405f' },
  ];

  const handleServiceSelect = (event: any) => {
    setSelectedService(event.target.value);
  };

  const handleServiceTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setActiveServiceTab(newValue);
    // Trigger notification animation
    setServiceChangeNotification(true);
    setTimeout(() => setServiceChangeNotification(false), 2000);
    
    // Scroll to top to show the change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionToggle = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleNewsletterSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #1e40af 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="4"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        },
      }}
    >

      {/* Main Footer Content */}
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, pb: 6 , mt:2}}>
        <Grid container spacing={6}>
          {/* Company Info */}
          <Grid item xs={12} md={6}>
            <Fade in timeout={1200}>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      background: 'linear-gradient(135deg, #3b82f6 0%, #14b8a6 100%)',
                      mr: 2,
                      position: 'relative',
                    }}
                  >
                    <Star sx={{ color: 'white' }} />
                    <Box
                      sx={{
                        position: 'absolute',
                        top: -2,
                        right: -2,
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                        animation: 'pulse 2s infinite',
                        '@keyframes pulse': {
                          '0%, 100%': { opacity: 1 },
                          '50%': { opacity: 0.5 },
                        },
                      }}
                    />
                  </Avatar>
                  <Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        background: 'linear-gradient(135deg, #ffffff 0%, #e0f2fe 100%)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      Jayam Consultant Services
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                      Services
                    </Typography>
                  </Box>
                </Box>
                
                <Stack direction="row" spacing={2}>
                  {socialLinks.map((social) => (
                    <IconButton
                      key={social.label}
                      href={social.href}
                      sx={{
                        width: 48,
                        height: 48,
                        bgcolor: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        '&:hover': {
                          bgcolor: social.color,
                          transform: 'translateY(-2px) scale(1.1)',
                          boxShadow: `0 8px 25px ${social.color}40`,
                        },
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    >
                      {social.icon}
                    </IconButton>
                  ))}
                </Stack>
              </Box>
            </Fade>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={3}>
            <Box>
              <Button
                onClick={() => handleSectionToggle('links')}
                sx={{
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  mb: 2,
                  p: 0,
                  justifyContent: 'space-between',
                  width: '100%',
                  display: { xs: 'flex', md: 'none' },
                }}
                endIcon={expandedSection === 'links' ? <ExpandLess /> : <ExpandMore />}
              >
                Quick Links
              </Button>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  mb: 4,
                  display: { xs: 'none', md: 'block' },
                  fontSize: '1.2rem',
                }}
              >
                Quick Links
              </Typography>
              <Collapse in={!isMobile || expandedSection === 'links'}>
                <Stack spacing={2}>
                  {quickLinks.map((link) => (
                    <Button
                      key={link.path}
                      component={Link}
                      to={link.path}
                      sx={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        justifyContent: 'flex-start',
                        p: 0,
                        fontWeight: 600,
                        fontSize: '1rem',
                        '&:hover': {
                          color: 'white',
                          transform: 'translateX(8px)',
                          '&::before': {
                            content: '"→"',
                            mr: 1,
                            opacity: 1,
                          },
                        },
                        '&::before': {
                          content: '"→"',
                          mr: 1,
                          opacity: 0,
                          transition: 'opacity 0.3s ease',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      {link.label}
                    </Button>
                  ))}
                </Stack>
              </Collapse>
            </Box>
          </Grid>


          {/* Contact Info */}
          <Grid item xs={12} md={3}>
            <Box>
              <Button
                onClick={() => handleSectionToggle('contact')}
                sx={{
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  mb: 2,
                  p: 0,
                  justifyContent: 'space-between',
                  width: '100%',
                  display: { xs: 'flex', md: 'none' },
                }}
                endIcon={expandedSection === 'contact' ? <ExpandLess /> : <ExpandMore />}
              >
                Get In Touch
              </Button>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  mb: 4,
                  display: { xs: 'none', md: 'block' },
                  fontSize: '1.2rem',
                }}
              >
                Get In Touch
              </Typography>
              <Collapse in={!isMobile || expandedSection === 'contact'}>
                <Stack spacing={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar
                      sx={{
                        bgcolor: 'rgba(59, 130, 246, 0.2)',
                        color: '#60a5fa',
                        width: 36,
                        height: 36,
                        mr: 2,
                      }}
                    >
                      <Email sx={{ fontSize: 18 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', fontWeight: 600 }}>
                        Email
                      </Typography>
                      <Typography
                        component="a"
                        href="mailto:info@jayamconsultant.com"
                        sx={{
                          color: 'white',
                          textDecoration: 'none',
                          display: 'block',
                          fontSize: '0.95rem',
                          '&:hover': { color: '#60a5fa' },
                        }}
                      >
                        info@jayamconsultant.com
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar
                      sx={{
                        bgcolor: 'rgba(20, 184, 166, 0.2)',
                        color: '#2dd4bf',
                        width: 36,
                        height: 36,
                        mr: 2,
                      }}
                    >
                      <Phone sx={{ fontSize: 18 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', fontWeight: 600 }}>
                        Phone
                      </Typography>
                      <Typography
                        component="a"
                        href="tel:+911234567890"
                        sx={{
                          color: 'white',
                          textDecoration: 'none',
                          display: 'block',
                          fontSize: '0.95rem',
                          '&:hover': { color: '#2dd4bf' },
                        }}
                      >
                        +91 12345 67890
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar
                      sx={{
                        bgcolor: 'rgba(139, 92, 246, 0.2)',
                        color: '#a78bfa',
                        width: 36,
                        height: 36,
                        mr: 2,
                      }}
                    >
                      <LocationOn sx={{ fontSize: 18 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', fontWeight: 600 }}>
                        Address
                      </Typography>
                      <Typography sx={{ color: 'white', fontSize: '0.95rem' }}>
                        Business District<br />
                        Mumbai, India
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </Collapse>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Bottom Bar */}
      <Box
        sx={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          py: 3,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Container maxWidth="lg">
          <Grid container alignItems="center" spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                © {new Date().getFullYear()} Jayam Consultant Services. All rights reserved.
              </Typography>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                justifyContent={{ md: 'flex-end' }}
                alignItems="center"
              >
                <Button
                  component={Link}
                  to="/privacy"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.7)',
                    '&:hover': { color: 'white' },
                    fontSize: '0.875rem',
                  }}
                >
                  Privacy Policy
                </Button>
                <Button
                  component={Link}
                  to="/terms"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.7)',
                    '&:hover': { color: 'white' },
                    fontSize: '0.875rem',
                  }}
                >
                  Terms of Service
                </Button>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                    Made with
                  </Typography>
                  <Favorite sx={{ color: '#ef4444', fontSize: 16 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                    in India
                  </Typography>
                </Box>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default MuiFooter;