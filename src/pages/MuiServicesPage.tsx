import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  Tab,
  Tabs,
  Stack,
  Avatar,
  Rating,
  Paper,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Fade,
  Slide,
  useTheme,
  useMediaQuery,
  IconButton,
  Zoom,
  Grow,
} from "@mui/material";
import {
  School,
  Work,
  Language,
  Campaign,
  CheckCircle,
  ArrowForward,
  Star,
  TrendingUp,
  People,
  Timeline,
  AutoAwesome,
  RocketLaunch,
  EmojiEvents,
  Favorite,
} from "@mui/icons-material";

interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  color: string;
  gradient: string;
  stats: { clients: string; success: string; rating: string };
  features: string[];
  process: Array<{ step: number; title: string; desc: string }>;
}

const MuiServicesPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [activeTab, setActiveTab] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  React.useEffect(() => {
    setIsVisible(true);
  }, []);

  const services: Service[] = [
    {
      id: "education",
      title: "Education Consultancy",
      subtitle: "Academic Excellence & Career Planning",
      description:
        "Comprehensive educational guidance to help students and professionals achieve their academic goals with personalized roadmaps and expert mentorship.",
      icon: <School sx={{ fontSize: 50 }} />,
      image:
        "https://images.pexels.com/photos/159844/book-address-book-learning-learn-159844.jpeg?auto=compress&cs=tinysrgb&w=800",
      color: "#3b82f6",
      gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
      stats: { clients: "200+", success: "95%", rating: "4.9" },
      features: [
        "Personalized Course Selection Guidance",
        "University Application Support",
        "Scholarship & Financial Aid Assistance",
        "Career Path Planning & Strategy",
        "Academic Performance Enhancement",
        "Study Abroad Consultation",
        "Professional Development Workshops",
        "Mentorship Programs",
      ],
      process: [
        {
          step: 1,
          title: "Initial Assessment",
          desc: "Comprehensive evaluation of academic background and goals",
        },
        {
          step: 2,
          title: "Strategy Development",
          desc: "Custom roadmap creation based on individual needs",
        },
        {
          step: 3,
          title: "Implementation",
          desc: "Guided execution with regular progress monitoring",
        },
        {
          step: 4,
          title: "Success Tracking",
          desc: "Continuous support until goal achievement",
        },
      ],
    },
    {
      id: "jobs",
      title: "Job Consultancy",
      subtitle: "Career Transformation & Job Placement",
      description:
        "Professional career guidance and job placement services with industry connections, interview preparation, and salary negotiation support.",
      icon: <Work sx={{ fontSize: 50 }} />,
      image:
        "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800",
      color: "#14b8a6",
      gradient: "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
      stats: { clients: "350+", success: "92%", rating: "4.8" },
      features: [
        "Professional Resume & CV Writing",
        "Interview Preparation & Mock Sessions",
        "Job Search Strategy & Market Analysis",
        "Salary Negotiation Coaching",
        "Career Transition Support",
        "LinkedIn Profile Optimization",
        "Industry Network Access",
        "Skills Assessment & Development",
      ],
      process: [
        {
          step: 1,
          title: "Career Analysis",
          desc: "In-depth review of skills, experience, and aspirations",
        },
        {
          step: 2,
          title: "Market Research",
          desc: "Industry trends analysis and opportunity identification",
        },
        {
          step: 3,
          title: "Application Strategy",
          desc: "Targeted job applications with optimized materials",
        },
        {
          step: 4,
          title: "Interview Success",
          desc: "Comprehensive preparation and follow-up support",
        },
      ],
    },
    {
      id: "web",
      title: "Web Services",
      subtitle: "Digital Solutions & Web Development",
      description:
        "Modern web development solutions to establish your digital presence and grow your business online with cutting-edge technologies.",
      icon: <Language sx={{ fontSize: 50 }} />,
      image:
        "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
      color: "#8b5cf6",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
      stats: { clients: "150+", success: "98%", rating: "4.9" },
      features: [
        "Custom Website Development",
        "E-commerce Solutions & Platforms",
        "Mobile App Development",
        "UI/UX Design & Prototyping",
        "Website Maintenance & Support",
        "Performance Optimization",
        "SEO-Friendly Development",
        "Cloud Hosting & Deployment",
      ],
      process: [
        {
          step: 1,
          title: "Discovery Phase",
          desc: "Requirements gathering and project scope definition",
        },
        {
          step: 2,
          title: "Design & Planning",
          desc: "Wireframes, mockups, and technical architecture",
        },
        {
          step: 3,
          title: "Development",
          desc: "Agile development with regular client feedback",
        },
        {
          step: 4,
          title: "Launch & Support",
          desc: "Deployment, testing, and ongoing maintenance",
        },
      ],
    },
    {
      id: "marketing",
      title: "Digital Marketing",
      subtitle: "Online Presence & Brand Growth",
      description:
        "Comprehensive digital marketing and social media management to boost your online visibility and drive business growth.",
      icon: <Campaign sx={{ fontSize: 50 }} />,
      image:
        "https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=600",
      color: "#ec4899",
      gradient: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
      stats: { clients: "180+", success: "94%", rating: "4.7" },
      features: [
        "Social Media Management & Strategy",
        "Content Creation & Copywriting",
        "SEO Optimization & Analytics",
        "PPC Advertising Campaigns",
        "Brand Strategy & Identity",
        "Email Marketing Automation",
        "Influencer Marketing",
        "Performance Tracking & Reporting",
      ],
      process: [
        {
          step: 1,
          title: "Brand Audit",
          desc: "Current presence analysis and competitor research",
        },
        {
          step: 2,
          title: "Strategy Creation",
          desc: "Comprehensive marketing plan and content calendar",
        },
        {
          step: 3,
          title: "Campaign Execution",
          desc: "Multi-channel marketing implementation",
        },
        {
          step: 4,
          title: "Optimization",
          desc: "Data-driven improvements and scaling",
        },
      ],
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer at Google",
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
      content:
        "The education consultancy helped me transition from marketing to tech. I got into Stanford for my MS in Computer Science!",
      service: "Education Consultancy",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Marketing Director",
      image:
        "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150",
      content:
        "Their job consultancy service was incredible. I landed my dream job with a 40% salary increase within 2 months!",
      service: "Job Consultancy",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "E-commerce Owner",
      image:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150",
      content:
        "The web development team created an amazing e-commerce platform that increased our sales by 300%!",
      service: "Web Services",
      rating: 5,
    },
  ];

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    setActiveStep(0);
  };

  const currentService = services[activeTab];

  return (
    <Box sx={{ pt: 10, bgcolor: "background.default", minHeight: "100vh" }}>
      {/* Hero Section */}
      <Box
        sx={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #3b82f6 50%, #8b5cf6 75%, #ec4899 100%)",
          color: "white",
          py: { xs: 10, md: 15 },
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 30% 70%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)",
            animation: "float 8s ease-in-out infinite",
          },
          "@keyframes float": {
            "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
            "50%": { transform: "translateY(-30px) rotate(180deg)" },
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Fade in timeout={1000}>
            <Box sx={{ textAlign: "center" }}>
              <Zoom in timeout={1500}>
                <AutoAwesome
                  sx={{
                    fontSize: 80,
                    mb: 3,
                    color: "#fbbf24",
                    animation: "sparkle 3s infinite",
                    "@keyframes sparkle": {
                      "0%, 100%": { transform: "rotate(0deg) scale(1)" },
                      "50%": { transform: "rotate(360deg) scale(1.2)" },
                    },
                  }}
                />
              </Zoom>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "3rem", sm: "4rem", md: "5rem" },
                  fontWeight: 800,
                  mb: 4,
                  textShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #e0f2fe 50%, #fbbf24 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundSize: "200% 200%",
                  animation: "gradientShift 4s ease-in-out infinite",
                  "@keyframes gradientShift": {
                    "0%, 100%": { backgroundPosition: "0% 50%" },
                    "50%": { backgroundPosition: "100% 50%" },
                  },
                }}
              >
                Premium Services
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  maxWidth: 900,
                  mx: "auto",
                  opacity: 0.9,
                  lineHeight: 1.6,
                  fontSize: { xs: "1.3rem", md: "1.8rem" },
                  animation: "fadeInUp 1s ease-out 0.5s both",
                  "@keyframes fadeInUp": {
                    "0%": { opacity: 0, transform: "translateY(30px)" },
                    "100%": { opacity: 1, transform: "translateY(0)" },
                  },
                }}
              >
                Professional consultancy services designed to accelerate your
                success across education, career, technology, and marketing
                domains.
              </Typography>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* Service Navigation Tabs */}
      <Container maxWidth="lg" sx={{ mt: -8, position: "relative", zIndex: 2 }}>
        <Paper
          elevation={0}
          sx={{
            borderRadius: 6,
            overflow: "hidden",
            background:
              "linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%)",
            backdropFilter: "blur(30px)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            boxShadow: "0 30px 80px rgba(0, 0, 0, 0.15)",
            transform: isVisible ? "translateY(0)" : "translateY(100px)",
            opacity: isVisible ? 1 : 0,
            transition: "all 1s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant={isMobile ? "scrollable" : "fullWidth"}
            scrollButtons="auto"
            sx={{
              p: 2,
              "& .MuiTabs-flexContainer": {
                gap: 2,
              },
              "& .MuiTab-root": {
                py: 3,
                px: 4,
                minHeight: 120,
                textTransform: "none",
                fontWeight: 600,
                fontSize: "1rem",
                borderRadius: 4,
                color: "text.secondary",
                border: "2px solid transparent",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                "&.Mui-selected": {
                  color: "white",
                  background:
                    currentService?.gradient ||
                    "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                  boxShadow: "0 15px 40px rgba(59, 130, 246, 0.4)",
                  transform: "translateY(-8px) scale(1.05)",
                  border: "2px solid rgba(255, 255, 255, 0.3)",
                },
                "&:hover": {
                  bgcolor: "action.hover",
                  transform: "translateY(-4px)",
                  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
                },
              },
              "& .MuiTabs-indicator": {
                display: "none",
              },
            }}
          >
            {services.map((service, index) => (
              <Tab
                key={service.id}
                icon={
                  <Avatar
                    sx={{
                      bgcolor:
                        activeTab === index
                          ? "rgba(255, 255, 255, 0.2)"
                          : `${service.color}20`,
                      color: activeTab === index ? "white" : service.color,
                      width: 60,
                      height: 60,
                      mb: 2,
                      border: `3px solid ${
                        activeTab === index
                          ? "rgba(255, 255, 255, 0.3)"
                          : service.color + "30"
                      }`,
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": {
                        transform: "scale(1.1) rotate(5deg)",
                      },
                    }}
                  >
                    {service.icon}
                  </Avatar>
                }
                label={
                  <Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        mb: 0.5,
                      }}
                    >
                      {service.title}
                    </Typography>
                    {!isMobile && (
                      <Typography
                        variant="body2"
                        sx={{
                          opacity: 0.8,
                          fontSize: "0.85rem",
                        }}
                      >
                        {service.subtitle}
                      </Typography>
                    )}
                  </Box>
                }
              />
            ))}
          </Tabs>
        </Paper>
      </Container>

      {/* Service Details */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Slide direction="up" in key={activeTab} timeout={600}>
          <Box>
            {/* Service Header */}
            <Grid container spacing={8} alignItems="center" sx={{ mb: 10 }}>
              <Grid item xs={12} md={6}>
                <Fade in timeout={800}>
                  <Box>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
                      <Avatar
                        sx={{
                          background: currentService.gradient,
                          width: 100,
                          height: 100,
                          mr: 4,
                          boxShadow: `0 15px 40px ${currentService.color}40`,
                          border: "4px solid rgba(255, 255, 255, 0.2)",
                        }}
                      >
                        {currentService.icon}
                      </Avatar>
                      <Box>
                        <Typography
                          variant="h2"
                          sx={{
                            fontWeight: 800,
                            mb: 1,
                            background: currentService.gradient,
                            backgroundClip: "text",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }}
                        >
                          {currentService.title}
                        </Typography>
                        <Typography
                          variant="h5"
                          sx={{
                            color: currentService.color,
                            fontWeight: 600,
                          }}
                        >
                          {currentService.subtitle}
                        </Typography>
                      </Box>
                    </Box>

                    <Typography
                      variant="h6"
                      sx={{
                        mb: 5,
                        lineHeight: 1.8,
                        color: "text.secondary",
                      }}
                    >
                      {currentService.description}
                    </Typography>

                    {/* Stats */}
                    <Grid container spacing={4}>
                      <Grid item xs={4}>
                        <Paper
                          sx={{
                            textAlign: "center",
                            p: 3,
                            borderRadius: 3,
                            background: `${currentService.color}10`,
                            border: `2px solid ${currentService.color}20`,
                          }}
                        >
                          <Typography
                            variant="h3"
                            sx={{
                              fontWeight: 800,
                              color: currentService.color,
                              mb: 1,
                            }}
                          >
                            {currentService.stats.clients}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ color: "text.secondary", fontWeight: 600 }}
                          >
                            Happy Clients
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={4}>
                        <Paper
                          sx={{
                            textAlign: "center",
                            p: 3,
                            borderRadius: 3,
                            background: `${currentService.color}10`,
                            border: `2px solid ${currentService.color}20`,
                          }}
                        >
                          <Typography
                            variant="h3"
                            sx={{
                              fontWeight: 800,
                              color: currentService.color,
                              mb: 1,
                            }}
                          >
                            {currentService.stats.success}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ color: "text.secondary", fontWeight: 600 }}
                          >
                            Success Rate
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={4}>
                        <Paper
                          sx={{
                            textAlign: "center",
                            p: 3,
                            borderRadius: 3,
                            background: `${currentService.color}10`,
                            border: `2px solid ${currentService.color}20`,
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              mb: 1,
                            }}
                          >
                            <Typography
                              variant="h3"
                              sx={{
                                fontWeight: 800,
                                color: currentService.color,
                                mr: 1,
                              }}
                            >
                              {currentService.stats.rating}
                            </Typography>
                            <Star sx={{ color: "#fbbf24", fontSize: 32 }} />
                          </Box>
                          <Typography
                            variant="body2"
                            sx={{ color: "text.secondary", fontWeight: 600 }}
                          >
                            Client Rating
                          </Typography>
                        </Paper>
                      </Grid>
                    </Grid>
                  </Box>
                </Fade>
              </Grid>

              <Grid item xs={12} md={6}>
                <Zoom in timeout={1000}>
                  <Box sx={{ position: "relative" }}>
                    <Paper
                      elevation={0}
                      sx={{
                        borderRadius: 6,
                        overflow: "hidden",
                        background:
                          "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        transform: "perspective(1000px) rotateY(5deg)",
                        transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                        "&:hover": {
                          transform:
                            "perspective(1000px) rotateY(0deg) scale(1.05)",
                          boxShadow: "0 40px 100px rgba(0, 0, 0, 0.3)",
                        },
                      }}
                    >
                      <CardMedia
                        component="img"
                        image={currentService.image}
                        alt={currentService.title}
                        sx={{
                          height: 400,
                          objectFit: "cover",
                        }}
                      />
                    </Paper>

                    <Paper
                      elevation={8}
                      sx={{
                        position: "absolute",
                        bottom: -30,
                        left: -30,
                        p: 4,
                        borderRadius: 4,
                        background:
                          "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                        animation: "float 4s ease-in-out infinite",
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Avatar
                          sx={{
                            background: currentService.gradient,
                            mr: 3,
                            width: 50,
                            height: 50,
                          }}
                        >
                          <EmojiEvents />
                        </Avatar>
                        <Box>
                          <Typography variant="h5" sx={{ fontWeight: 700 }}>
                            Premium Service
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ color: "text.secondary" }}
                          >
                            Expert Consultation
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>
                  </Box>
                </Zoom>
              </Grid>
            </Grid>

            {/* Features Grid */}
            <Box sx={{ mb: 10 }}>
              <Typography
                variant="h2"
                sx={{
                  textAlign: "center",
                  mb: 8,
                  fontWeight: 800,
                  background:
                    "linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #8b5cf6 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                What's Included
              </Typography>

              <Grid container spacing={3}>
                {currentService.features.map((feature, index) => (
                  <Grid item xs={12} sm={6} md={3} key={feature}>
                    <Grow in timeout={600 + index * 100}>
                      <Card
                        sx={{
                          height: "100%",
                          textAlign: "center",
                          p: 2,
                          borderRadius: 4,
                          background:
                            "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                          border: `2px solid ${currentService.color}20`,
                          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                          "&:hover": {
                            transform: "translateY(-4px) scale(1.01)",
                            boxShadow: `0 25px 60px ${currentService.color}30`,
                            background: `${currentService.color}05`,
                          },
                        }}
                      >
                        <Avatar
                          sx={{
                            background: currentService.gradient,
                            mx: "auto",
                            mb: 2,
                            width: 40,
                            height: 40,
                          }}
                        >
                          <CheckCircle sx={{ fontSize: 20 }} />
                        </Avatar>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            color: currentService.color,
                            fontSize: "0.85rem",
                          }}
                        >
                          {feature}
                        </Typography>
                      </Card>
                    </Grow>
                  </Grid>
                ))}
              </Grid>
            </Box>

            {/* Process Timeline */}
            <Box sx={{ mb: 10 }}>
              <Typography
                variant="h2"
                sx={{
                  textAlign: "center",
                  mb: 8,
                  fontWeight: 800,
                  background:
                    "linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #8b5cf6 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Our Process
              </Typography>

              <Paper
                elevation={4}
                sx={{
                  p: 6,
                  borderRadius: 4,
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                  border: `2px solid ${currentService.color}20`,
                }}
              >
                <Grid container spacing={4}>
                  {currentService.process.map((step, index) => (
                    <Grid item xs={12} sm={6} md={3} key={step.step}>
                      <Fade in timeout={800 + index * 200}>
                        <Box sx={{ textAlign: "center" }}>
                          <Avatar
                            sx={{
                              background: currentService.gradient,
                              width: 80,
                              height: 80,
                              mx: "auto",
                              mb: 3,
                              fontSize: "2rem",
                              fontWeight: 800,
                              boxShadow: `0 10px 30px ${currentService.color}40`,
                            }}
                          >
                            {step.step}
                          </Avatar>
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 700,
                              mb: 2,
                              color: currentService.color,
                            }}
                          >
                            {step.title}
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              color: "text.secondary",
                              lineHeight: 1.6,
                            }}
                          >
                            {step.desc}
                          </Typography>
                        </Box>
                      </Fade>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </Box>

            {/* CTA Section */}
            <Paper
              elevation={0}
              sx={{
                background: `linear-gradient(135deg, ${currentService.color}15 0%, ${currentService.color}05 100%)`,
                p: 8,
                borderRadius: 6,
                textAlign: "center",
                border: `2px solid ${currentService.color}20`,
              }}
            >
              <RocketLaunch
                sx={{
                  fontSize: 80,
                  color: currentService.color,
                  mb: 3,
                  animation: "bounce 2s infinite",
                  "@keyframes bounce": {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-20px)" },
                  },
                }}
              />
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  mb: 3,
                  color: currentService.color,
                }}
              >
                Ready to Get Started?
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  mb: 5,
                  maxWidth: 700,
                  mx: "auto",
                  color: "text.secondary",
                  lineHeight: 1.6,
                }}
              >
                Take the first step towards achieving your goals. Our expert
                consultants are ready to help you succeed.
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={3}
                justifyContent="center"
              >
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  sx={{
                    background: currentService.gradient,
                    px: 6,
                    py: 2.5,
                    borderRadius: 4,
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    textTransform: "none",
                    boxShadow: `0 15px 40px ${currentService.color}40`,
                    "&:hover": {
                      transform: "translateY(-5px) scale(1.05)",
                      boxShadow: `0 25px 60px ${currentService.color}60`,
                    },
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  Book Free Consultation
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: currentService.color,
                    color: currentService.color,
                    px: 6,
                    py: 2.5,
                    borderRadius: 4,
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    textTransform: "none",
                    borderWidth: 2,
                    "&:hover": {
                      borderColor: currentService.color,
                      background: `${currentService.color}10`,
                      transform: "translateY(-5px)",
                    },
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  View Pricing Plans
                </Button>
              </Stack>
            </Paper>
          </Box>
        </Slide>
      </Container>

      {/* Testimonials */}
      <Box
        sx={{
          background:
            "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #f1f5f9 100%)",
          py: 12,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            sx={{
              textAlign: "center",
              mb: 3,
              fontWeight: 800,
              background:
                "linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #8b5cf6 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Success Stories
          </Typography>
          <Typography
            variant="h5"
            sx={{
              textAlign: "center",
              mb: 8,
              color: "text.secondary",
            }}
          >
            Real results from real clients across all our services
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              gap: 3, // space between cards
            }}
          >
            {testimonials.map((testimonial, index) => (
              <Zoom in timeout={800 + index * 200} key={testimonial.name}>
                <Card
                  sx={{
                    height: 400,
                    width: "400px", // fixed width instead of 30%
                    p: 3,
                    textAlign: "center",
                    borderRadius: 4,
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    border: "1px solid rgba(59, 130, 246, 0.1)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      transform: "translateY(-8px) scale(1.02)",
                      boxShadow: "0 25px 80px rgba(59, 130, 246, 0.2)",
                      "& .testimonial-avatar": {
                        transform: "scale(1.1)",
                        boxShadow: "0 15px 40px rgba(59, 130, 246, 0.3)",
                      },
                    },
                  }}
                >
                  <Avatar
                    src={testimonial.image}
                    sx={{
                      width: 80,
                      height: 80,
                      mx: "auto",
                      mb: 3,
                      border: "4px solid #ffffff",
                      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  />

                  <Rating
                    value={testimonial.rating}
                    readOnly
                    sx={{
                      mb: 3,
                      "& .MuiRating-iconFilled": {
                        color: "#fbbf24",
                      },
                    }}
                  />

                  <Typography
                    variant="body2"
                    sx={{
                      fontStyle: "italic",
                      mb: 3,
                      lineHeight: 1.7,
                      color: "text.secondary",
                    }}
                  >
                    "{testimonial.content}"
                  </Typography>

                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {testimonial.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary", mb: 1 }}
                  >
                    {testimonial.role}
                  </Typography>
                  <Chip
                    label={testimonial.service}
                    size="small"
                    sx={{
                      background:
                        "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                      color: "white",
                      fontWeight: 600,
                    }}
                  />
                </Card>
              </Zoom>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default MuiServicesPage;
