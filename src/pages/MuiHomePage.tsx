import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Avatar,
  Chip,
  Stack,
  Paper,
  Rating,
  useTheme,
  useMediaQuery,
  Fade,
  Slide,
  Grow,
  Zoom,
  IconButton,
  Divider,
} from "@mui/material";
import {
  ArrowForward,
  Star,
  TrendingUp,
  People,
  EmojiEvents,
  PlayArrow,
  CheckCircle,
  BarChart,
  Language,
  School,
  Work,
  Campaign,
  FlashOn,
  Favorite,
  AutoAwesome,
  RocketLaunch,
  Celebration,
} from "@mui/icons-material";

const MuiHomePage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const statsRef = useRef<HTMLDivElement>(null);
  const [isStatsVisible, setIsStatsVisible] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(false);

  useEffect(() => {
    setIsVisible(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsStatsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      title: "Education Consultancy",
      description:
        "Expert guidance for academic success and career planning with personalized roadmaps.",
      icon: <School sx={{ fontSize: 40 }} />,
      image:
        "https://images.pexels.com/photos/159844/book-address-book-learning-learn-159844.jpeg?auto=compress&cs=tinysrgb&w=600",
      color: "#3b82f6",
      gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
      features: [
        "Course Selection",
        "University Applications",
        "Scholarship Guidance",
      ],
    },
    {
      title: "Job Consultancy",
      description:
        "Professional career guidance and job placement assistance with industry connections.",
      icon: <Work sx={{ fontSize: 40 }} />,
      image:
        "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=600",
      color: "#14b8a6",
      gradient: "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
      features: ["Resume Building", "Interview Prep", "Job Matching"],
    },
    {
      title: "Web Services",
      description:
        "Modern web development and digital solutions for your business growth.",
      icon: <Language sx={{ fontSize: 40 }} />,
      image:
        "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600",
      color: "#8b5cf6",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
      features: ["Website Development", "E-commerce", "Mobile Apps"],
    },
    {
      title: "Digital Marketing",
      description:
        "Comprehensive social media and online marketing solutions for maximum reach.",
      icon: <Campaign sx={{ fontSize: 40 }} />,
      image:
        "https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=600",
      color: "#ec4899",
      gradient: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
      features: ["Social Media", "SEO Optimization", "Content Strategy"],
    },
  ];

  const stats = [
    {
      number: 500,
      label: "Happy Clients",
      suffix: "+",
      icon: <People />,
      color: "#3b82f6",
    },
    {
      number: 98,
      label: "Success Rate",
      suffix: "%",
      icon: <TrendingUp />,
      color: "#14b8a6",
    },
    {
      number: 50,
      label: "Expert Team",
      suffix: "+",
      icon: <EmojiEvents />,
      color: "#8b5cf6",
    },
    {
      number: 24,
      label: "Support Hours",
      suffix: "/7",
      icon: <FlashOn />,
      color: "#ec4899",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer",
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
      content:
        "Jayam Consultant Services helped me transition from marketing to tech. Their guidance was invaluable!",
      rating: 5,
      company: "Google",
    },
    {
      name: "Michael Chen",
      role: "Business Owner",
      image:
        "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150",
      content:
        "The web development team created an amazing website that boosted our online presence significantly.",
      rating: 5,
      company: "TechCorp",
    },
    {
      name: "Emily Rodriguez",
      role: "Graduate Student",
      image:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150",
      content:
        "Their education consultancy helped me get into my dream university with a full scholarship!",
      rating: 5,
      company: "Stanford University",
    },
  ];

  const AnimatedCounter: React.FC<{
    end: number;
    suffix: string;
    duration?: number;
  }> = ({ end, suffix, duration = 2000 }) => {
    const [count, setCount] = React.useState(0);

    React.useEffect(() => {
      if (!isStatsVisible) return;

      let startTime: number;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        setCount(Math.floor(progress * end));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }, [isStatsVisible, end, duration]);

    return (
      <span>
        {count}
        {suffix}
      </span>
    );
  };

  return (
    <Box sx={{ overflow: "hidden" }}>
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #1e40af 50%, #0d9488 75%, #8b5cf6 100%)",
          color: "white",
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
              "radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.3) 0%, transparent 50%)",
            animation: "float 6s ease-in-out infinite",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          },
          "@keyframes float": {
            "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
            "50%": { transform: "translateY(-20px) rotate(180deg)" },
          },
        }}
      >
        <Container
          maxWidth="lg"
          sx={{ position: "relative", zIndex: 1, pt: 10 }}
        >
          <Grid container spacing={6} alignItems="center">
            {/* Left Content */}
            <Grid item xs={12} lg={6}>
              <Fade in={isVisible} timeout={1000}>
                <Box sx={{ textAlign: { xs: "center", lg: "left" } }}>
                  <Zoom in={isVisible} timeout={1500}>
                    <Chip
                      icon={
                        <AutoAwesome
                          sx={{ animation: "sparkle 2s infinite" }}
                        />
                      }
                      label="Transform Your Future Today"
                      sx={{
                        bgcolor: "rgba(255, 255, 255, 0.15)",
                        color: "white",
                        mb: 4,
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        fontSize: "1rem",
                        py: 3,
                        px: 2,
                        fontWeight: 600,
                        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
                        "@keyframes sparkle": {
                          "0%, 100%": { transform: "rotate(0deg) scale(1)" },
                          "50%": { transform: "rotate(180deg) scale(1.2)" },
                        },
                      }}
                    />
                  </Zoom>

                  <Typography
                    variant="h1"
                    sx={{
                      fontSize: { xs: "3rem", md: "4rem", lg: "5rem" },
                      fontWeight: 800,
                      mb: 3,
                      lineHeight: 1.1,
                      textShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
                      animation: "slideInUp 1s ease-out",
                      "@keyframes slideInUp": {
                        "0%": { opacity: 0, transform: "translateY(50px)" },
                        "100%": { opacity: 1, transform: "translateY(0)" },
                      },
                    }}
                  >
                    Expert
                    <Box
                      component="span"
                      sx={{
                        display: "block",
                        background:
                          "linear-gradient(135deg, #fbbf24 0%, #f59e0b 25%, #ec4899 50%, #8b5cf6 75%, #3b82f6 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundSize: "200% 200%",
                        animation: "gradientShift 3s ease-in-out infinite",
                        "@keyframes gradientShift": {
                          "0%, 100%": { backgroundPosition: "0% 50%" },
                          "50%": { backgroundPosition: "100% 50%" },
                        },
                      }}
                    >
                      Consultancy
                    </Box>
                    Services
                  </Typography>

                  <Typography
                    variant="h5"
                    sx={{
                      color: "rgba(255, 255, 255, 0.9)",
                      mb: 5,
                      lineHeight: 1.6,
                      maxWidth: 600,
                      fontSize: { xs: "1.2rem", md: "1.5rem" },
                      animation: "fadeInUp 1s ease-out 0.3s both",
                      "@keyframes fadeInUp": {
                        "0%": { opacity: 0, transform: "translateY(30px)" },
                        "100%": { opacity: 1, transform: "translateY(0)" },
                      },
                    }}
                  >
                    Empowering individuals and businesses through personalized
                    guidance in education, career development, web services, and
                    digital marketing solutions.
                  </Typography>

                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={3}
                    sx={{
                      justifyContent: { xs: "center", lg: "flex-start" },
                      animation: "fadeInUp 1s ease-out 0.6s both",
                    }}
                  >
                    <Button
                      component={Link}
                      to="/contact"
                      variant="contained"
                      size="large"
                      endIcon={<RocketLaunch />}
                      sx={{
                        background:
                          "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                        color: "#1e293b",
                        px: 5,
                        py: 2.5,
                        borderRadius: 4,
                        fontWeight: 700,
                        fontSize: "1.1rem",
                        textTransform: "none",
                        boxShadow: "0 10px 40px rgba(255, 255, 255, 0.3)",
                        border: "2px solid rgba(255, 255, 255, 0.2)",
                        "&:hover": {
                          background:
                            "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
                          transform: "translateY(-5px) scale(1.05)",
                          boxShadow: "0 20px 60px rgba(255, 255, 255, 0.4)",
                        },
                        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                    >
                      Get Started Now
                    </Button>

                    <Button
                      component={Link}
                      to="/services"
                      variant="outlined"
                      size="large"
                      startIcon={<AutoAwesome />}
                      sx={{
                        borderColor: "rgba(255, 255, 255, 0.6)",
                        color: "white",
                        px: 5,
                        py: 2.5,
                        borderRadius: 4,
                        fontWeight: 700,
                        fontSize: "1.1rem",
                        textTransform: "none",
                        borderWidth: 2,
                        backdropFilter: "blur(20px)",
                        background: "rgba(255, 255, 255, 0.1)",
                        "&:hover": {
                          borderColor: "white",
                          background: "rgba(255, 255, 255, 0.2)",
                          transform: "translateY(-5px)",
                          boxShadow: "0 15px 50px rgba(255, 255, 255, 0.2)",
                        },
                        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                    >
                      View Services
                    </Button>
                  </Stack>
                </Box>
              </Fade>
            </Grid>

            {/* Right Content - Hero Image */}
            <Grid item xs={12} lg={6}>
              <Slide direction="left" in={isVisible} timeout={1200}>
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
                      transform: "perspective(1000px) rotateY(-5deg)",
                      transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": {
                        transform:
                          "perspective(1000px) rotateY(0deg) scale(1.02)",
                        boxShadow: "0 30px 80px rgba(0, 0, 0, 0.3)",
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      image="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Professional Consulting"
                      sx={{
                        width: "100%",
                        height: { xs: 300, md: 400, lg: 500 },
                        objectFit: "cover",
                      }}
                    />
                  </Paper>

                  {/* Floating Elements */}
                  <Zoom in={isVisible} timeout={2000}>
                    <Paper
                      elevation={8}
                      sx={{
                        position: "absolute",
                        top: -30,
                        left: -30,
                        p: 3,
                        borderRadius: 4,
                        background:
                          "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                        animation: "float 3s ease-in-out infinite",
                        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
                      }}
                    >
                      <Avatar
                        sx={{
                          background:
                            "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                          width: 60,
                          height: 60,
                        }}
                      >
                        <TrendingUp sx={{ fontSize: 30 }} />
                      </Avatar>
                    </Paper>
                  </Zoom>

                  <Zoom in={isVisible} timeout={2500}>
                    <Paper
                      elevation={8}
                      sx={{
                        position: "absolute",
                        bottom: -30,
                        right: -30,
                        p: 4,
                        borderRadius: 4,
                        background:
                          "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                        textAlign: "center",
                        animation: "float 3s ease-in-out infinite 1s",
                        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
                      }}
                    >
                      <Typography
                        variant="h3"
                        sx={{
                          fontWeight: 800,
                          background:
                            "linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%)",
                          backgroundClip: "text",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          mb: 1,
                        }}
                      >
                        98%
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "text.secondary", fontWeight: 600 }}
                      >
                        Success Rate
                      </Typography>
                    </Paper>
                  </Zoom>
                </Box>
              </Slide>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Box ref={statsRef}>
          <Fade in={isStatsVisible} timeout={800}>
            <Typography
              variant="h2"
              sx={{
                textAlign: "center",
                fontWeight: 800,
                mb: 8,
                background:
                  "linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #8b5cf6 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Our Impact in Numbers
            </Typography>
          </Fade>
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={stat.label}>
                <Grow in={isStatsVisible} timeout={800 + index * 200}>
                  <Card
                    sx={{
                      textAlign: "center",
                      p: 4,
                      height: "100%",
                      background:
                        "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                      borderRadius: 4,
                      border: "1px solid rgba(59, 130, 246, 0.1)",
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": {
                        transform: "translateY(-15px) scale(1.05)",
                        boxShadow: "0 25px 80px rgba(59, 130, 246, 0.25)",
                        background:
                          "linear-gradient(135deg, #ffffff 0%, #eff6ff 100%)",
                      },
                    }}
                  >
                    <Avatar
                      sx={{
                        background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}dd 100%)`,
                        width: 80,
                        height: 80,
                        mx: "auto",
                        mb: 3,
                        boxShadow: `0 10px 30px ${stat.color}40`,
                      }}
                    >
                      {React.cloneElement(stat.icon, { sx: { fontSize: 40 } })}
                    </Avatar>
                    <Typography
                      variant="h2"
                      sx={{
                        fontWeight: 800,
                        background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}dd 100%)`,
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        mb: 2,
                      }}
                    >
                      <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{ color: "text.secondary", fontWeight: 600 }}
                    >
                      {stat.label}
                    </Typography>
                  </Card>
                </Grow>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      {/* Services Section */}
      <Box
        sx={{
          background:
            "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #f1f5f9 100%)",
          py: 12,
          position: "relative",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Box sx={{ textAlign: "center", mb: 10 }}>
            <Fade in timeout={1000}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  mb: 3,
                  background:
                    "linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #8b5cf6 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Our Premium Services
              </Typography>
            </Fade>
            <Fade in timeout={1200}>
              <Typography
                variant="h5"
                sx={{
                  color: "text.secondary",
                  maxWidth: 800,
                  mx: "auto",
                  lineHeight: 1.6,
                }}
              >
                Comprehensive solutions designed to accelerate your success
                across multiple domains
              </Typography>
            </Fade>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap", // allows wrapping on small screens
              justifyContent: "center",
              gap: 3, // space between cards
            }}
          >
            {services.map((service, index) => (
              <Fade in timeout={800 + index * 200} key={service.title}>
                <Card
                  sx={{
                    height: 450,
                    width: "400px", // fixed width instead of 30%
                    borderRadius: 4,
                    overflow: "hidden",
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    border: "1px solid rgba(59, 130, 246, 0.1)",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      transform: "translateY(-6px) scale(1.01)",
                      boxShadow: "0 30px 80px rgba(0, 0, 0, 0.15)",
                      "& .service-image": {
                        transform: "scale(1.1)",
                      },
                      "& .service-icon": {
                        transform: "scale(1.2) rotate(10deg)",
                      },
                    },
                  }}
                >
                  <Box sx={{ position: "relative", overflow: "hidden" }}>
                    <CardMedia
                      component="img"
                      image={service.image}
                      alt={service.title}
                      className="service-image"
                      sx={{
                        height: 200,
                        objectFit: "cover",
                        transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `linear-gradient(135deg, ${service.color}20 0%, transparent 70%)`,
                      }}
                    />
                    <Avatar
                      className="service-icon"
                      sx={{
                        position: "absolute",
                        top: 15,
                        right: 15,
                        background: service.gradient,
                        width: 50,
                        height: 50,
                        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
                        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                    >
                      {React.cloneElement(service.icon, {
                        sx: { fontSize: 28 },
                      })}
                    </Avatar>
                  </Box>

                  <CardContent sx={{ p: 3 }}>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        mb: 2,
                        color: service.color,
                      }}
                    >
                      {service.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        mb: 2,
                        lineHeight: 1.6,
                      }}
                    >
                      {service.description}
                    </Typography>

                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ flexWrap: "wrap", gap: 1, mb: 3 }}
                    >
                      {service.features.map((feature) => (
                        <Chip
                          key={feature}
                          icon={<CheckCircle sx={{ fontSize: 14 }} />}
                          label={feature}
                          size="small"
                          sx={{
                            background: `${service.color}15`,
                            color: service.color,
                            fontWeight: 600,
                            "&:hover": {
                              background: `${service.color}25`,
                              transform: "scale(1.05)",
                            },
                            transition: "all 0.3s ease",
                          }}
                        />
                      ))}
                    </Stack>

                    <Button
                      component={Link}
                      to="/services"
                      endIcon={<ArrowForward />}
                      sx={{
                        background: service.gradient,
                        color: "white",
                        fontWeight: 600,
                        px: 3,
                        py: 1,
                        borderRadius: 3,
                        textTransform: "none",
                        "&:hover": {
                          transform: "translateX(5px)",
                          boxShadow: `0 10px 30px ${service.color}40`,
                        },
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </Fade>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Testimonials Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Box sx={{ textAlign: "center", mb: 10 }}>
          <Fade in timeout={1000}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                mb: 3,
                background:
                  "linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #8b5cf6 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              What Our Clients Say
            </Typography>
          </Fade>
          <Fade in timeout={1200}>
            <Typography variant="h5" sx={{ color: "text.secondary" }}>
              Real stories from people who transformed their careers with us
            </Typography>
          </Fade>
        </Box>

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
                  justifyContent:"center",
                  alignItems:"center",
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
                  className="testimonial-avatar"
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

                <Divider sx={{ mb: 3 }} />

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
                  label={testimonial.company}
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

      {/* CTA Section */}
      <Box
        sx={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #3b82f6 50%, #8b5cf6 75%, #ec4899 100%)",
          color: "white",
          py: 12,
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
              "radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 70%)",
          },
        }}
      >
        <Container
          maxWidth="md"
          sx={{ textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <Fade in timeout={1000}>
            <Box sx={{ mb: 4 }}>
              <Celebration sx={{ fontSize: 80, mb: 3, color: "#fbbf24" }} />
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  mb: 3,
                  textShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
                }}
              >
                Ready to Transform Your Future?
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  mb: 6,
                  opacity: 0.9,
                  lineHeight: 1.6,
                }}
              >
                Join hundreds of successful clients who have achieved their
                goals with our expert guidance
              </Typography>
            </Box>
          </Fade>

          <Zoom in timeout={1200}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={3}
              sx={{ justifyContent: "center" }}
            >
              <Button
                component={Link}
                to="/contact"
                variant="contained"
                size="large"
                endIcon={<RocketLaunch />}
                sx={{
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                  color: "#1e293b",
                  px: 6,
                  py: 3,
                  borderRadius: 4,
                  fontWeight: 700,
                  fontSize: "1.2rem",
                  textTransform: "none",
                  boxShadow: "0 15px 50px rgba(255, 255, 255, 0.3)",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
                    transform: "translateY(-5px) scale(1.05)",
                    boxShadow: "0 25px 70px rgba(255, 255, 255, 0.4)",
                  },
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                Start Your Journey
              </Button>

              <Button
                component={Link}
                to="/services"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: "rgba(255, 255, 255, 0.6)",
                  color: "white",
                  px: 6,
                  py: 3,
                  borderRadius: 4,
                  fontWeight: 700,
                  fontSize: "1.2rem",
                  textTransform: "none",
                  borderWidth: 2,
                  backdropFilter: "blur(20px)",
                  background: "rgba(255, 255, 255, 0.1)",
                  "&:hover": {
                    borderColor: "white",
                    background: "rgba(255, 255, 255, 0.2)",
                    transform: "translateY(-5px)",
                    boxShadow: "0 20px 60px rgba(255, 255, 255, 0.2)",
                  },
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                Explore Services
              </Button>
            </Stack>
          </Zoom>
        </Container>
      </Box>
    </Box>
  );
};

export default MuiHomePage;
