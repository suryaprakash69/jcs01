import React from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Avatar,
  Chip,
  Stack,
  Paper,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  useTheme,
  useMediaQuery,
  Fade,
  Slide,
  Zoom,
  Grow,
} from "@mui/material";
import {
  EmojiEvents,
  People,
  TrendingUp,
  Lightbulb,
  Favorite,
  Language,
  Star,
  CheckCircle,
  ArrowForward,
  Zap,
  Shield,
  Schedule,
  AutoAwesome,
  RocketLaunch,
  Celebration,
  WorkspacePremium,
} from "@mui/icons-material";

const MuiAboutPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    setIsVisible(true);
  }, []);

  const values = [
    {
      title: "Excellence",
      description:
        "We strive for perfection in every project, delivering results that exceed expectations.",
      icon: <EmojiEvents sx={{ fontSize: 40 }} />,
      color: "#3b82f6",
      gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
    },
    {
      title: "Innovation",
      description:
        "Staying ahead with cutting-edge solutions and creative approaches to challenges.",
      icon: <Lightbulb sx={{ fontSize: 40 }} />,
      color: "#14b8a6",
      gradient: "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
    },
    {
      title: "Integrity",
      description:
        "Building trust through transparency, honesty, and ethical business practices.",
      icon: <Shield sx={{ fontSize: 40 }} />,
      color: "#8b5cf6",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
    },
    {
      title: "Client Focus",
      description:
        "Your success is our priority. We listen, understand, and deliver personalized solutions.",
      icon: <Favorite sx={{ fontSize: 40 }} />,
      color: "#ec4899",
      gradient: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
    },
  ];

  const team = [
    {
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      image:
        "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "15+ years in consultancy with expertise in education and career guidance.",
      specialties: ["Education Strategy", "Leadership", "Business Development"],
      color: "#3b82f6",
    },
    {
      name: "Priya Sharma",
      role: "Head of Education",
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "Former university admissions officer with 12+ years helping students achieve their dreams.",
      specialties: [
        "University Applications",
        "Scholarship Guidance",
        "Academic Planning",
      ],
      color: "#14b8a6",
    },
    {
      name: "Amit Patel",
      role: "Career Consultant",
      image:
        "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "HR veteran with extensive experience in recruitment and career development.",
      specialties: ["Job Placement", "Interview Coaching", "Career Transition"],
      color: "#8b5cf6",
    },
    {
      name: "Sarah Johnson",
      role: "Digital Marketing Lead",
      image:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "Digital marketing expert with proven track record in brand growth and online presence.",
      specialties: ["Social Media", "Content Strategy", "Brand Development"],
      color: "#ec4899",
    },
  ];

  const milestones = [
    {
      year: "2018",
      title: "Company Founded",
      description:
        "Started with a vision to transform lives through expert consultancy",
      icon: <RocketLaunch />,
    },
    {
      year: "2019",
      title: "100+ Clients",
      description:
        "Reached our first major milestone with successful client outcomes",
      icon: <People />,
    },
    {
      year: "2020",
      title: "Digital Expansion",
      description: "Launched web services and digital marketing divisions",
      icon: <Language />,
    },
    {
      year: "2021",
      title: "500+ Success Stories",
      description:
        "Celebrated helping over 500 individuals achieve their goals",
      icon: <Celebration />,
    },
    {
      year: "2022",
      title: "Industry Recognition",
      description:
        'Awarded "Best Consultancy Firm" by Business Excellence Awards',
      icon: <EmojiEvents />,
    },
    {
      year: "2023",
      title: "Global Reach",
      description:
        "Expanded services internationally with clients across 15 countries",
      icon: <Language />,
    },
  ];

  const stats = [
    {
      number: "1000+",
      label: "Happy Clients",
      icon: <People />,
      color: "#3b82f6",
    },
    {
      number: "98%",
      label: "Success Rate",
      icon: <TrendingUp />,
      color: "#14b8a6",
    },
    {
      number: "50+",
      label: "Expert Team",
      icon: <EmojiEvents />,
      color: "#8b5cf6",
    },
    {
      number: "6+",
      label: "Years Experience",
      icon: <Schedule />,
      color: "#ec4899",
    },
  ];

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
              "radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)",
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
                    fontSize: 100,
                    mb: 4,
                    color: "#fbbf24",
                    animation: "sparkle 3s infinite",
                    "@keyframes sparkle": {
                      "0%, 100%": { transform: "rotate(0deg) scale(1)" },
                      "50%": { transform: "rotate(360deg) scale(1.3)" },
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
                    "linear-gradient(135deg, #ffffff 0%, #fbbf24 50%, #ec4899 100%)",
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
                About Jayam Consultant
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
                Empowering dreams, transforming futures. We're more than
                consultants – we're your partners in success.
              </Typography>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* Mission & Vision */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Grid container spacing={10} alignItems="center">
          <Grid item xs={12} md={6}>
            <Slide direction="right" in={isVisible} timeout={800}>
              <Box sx={{ position: "relative" }}>
                <Paper
                  elevation={0}
                  sx={{
                    borderRadius: 6,
                    overflow: "hidden",
                    background:
                      "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(59, 130, 246, 0.2)",
                    transform: "perspective(1000px) rotateY(-5deg)",
                    transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      transform:
                        "perspective(1000px) rotateY(0deg) scale(1.05)",
                      boxShadow: "0 40px 100px rgba(59, 130, 246, 0.3)",
                    },
                  }}
                >
                  <Box
                    component="img"
                    src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Our Mission"
                    sx={{
                      width: "100%",
                      height: 500,
                      objectFit: "cover",
                    }}
                  />
                </Paper>

                <Paper
                  elevation={8}
                  sx={{
                    position: "absolute",
                    bottom: -40,
                    right: -40,
                    p: 4,
                    borderRadius: 4,
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    animation: "float 4s ease-in-out infinite 1s",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Avatar
                      sx={{
                        background:
                          "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                        mr: 3,
                        width: 60,
                        height: 60,
                      }}
                    >
                      <WorkspacePremium sx={{ fontSize: 30 }} />
                    </Avatar>
                    <Box>
                      <Typography
                        variant="h4"
                        sx={{ fontWeight: 800, color: "#3b82f6" }}
                      >
                        6+ Years
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ color: "text.secondary", fontWeight: 600 }}
                      >
                        of Excellence
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </Box>
            </Slide>
          </Grid>

          <Grid item xs={12} md={6}>
            <Fade in timeout={1000}>
              <Box>
                <Box sx={{ mb: 8 }}>
                  <Typography
                    variant="h2"
                    sx={{
                      fontWeight: 800,
                      mb: 4,
                      background:
                        "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Our Mission
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      mb: 4,
                      lineHeight: 1.8,
                      color: "text.secondary",
                    }}
                  >
                    To provide comprehensive, personalized consultancy services
                    that empower individuals and businesses to achieve their
                    full potential. We believe in creating lasting impact
                    through expert guidance, innovative solutions, and
                    unwavering commitment to client success.
                  </Typography>
                  <Paper
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      p: 3,
                      borderRadius: 3,
                      background:
                        "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
                      border: "2px solid #bfdbfe",
                    }}
                  >
                    <Avatar
                      sx={{
                        background:
                          "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                        mr: 3,
                        width: 50,
                        height: 50,
                      }}
                    >
                      <CheckCircle />
                    </Avatar>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 600, color: "#1e40af" }}
                    >
                      Personalized approach for every client
                    </Typography>
                  </Paper>
                </Box>

                <Box>
                  <Typography
                    variant="h2"
                    sx={{
                      fontWeight: 800,
                      mb: 4,
                      background:
                        "linear-gradient(135deg, #14b8a6 0%, #8b5cf6 100%)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Our Vision
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      mb: 4,
                      lineHeight: 1.8,
                      color: "text.secondary",
                    }}
                  >
                    To be the world's most trusted consultancy firm, recognized
                    for transforming lives and businesses through innovative
                    solutions, expert guidance, and measurable results. We
                    envision a future where everyone has access to the support
                    they need to achieve their dreams.
                  </Typography>
                  <Paper
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      p: 3,
                      borderRadius: 3,
                      background:
                        "linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)",
                      border: "2px solid #99f6e4",
                    }}
                  >
                    <Avatar
                      sx={{
                        background:
                          "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
                        mr: 3,
                        width: 50,
                        height: 50,
                      }}
                    >
                      <Language />
                    </Avatar>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 600, color: "#0f766e" }}
                    >
                      Global impact, local expertise
                    </Typography>
                  </Paper>
                </Box>
              </Box>
            </Fade>
          </Grid>
        </Grid>
      </Container>

      {/* Stats Section */}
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
              "radial-gradient(circle at 70% 30%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Box sx={{ textAlign: "center", mb: 10 }}>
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
              Our Impact in Numbers
            </Typography>
            <Typography variant="h5" sx={{ color: "text.secondary" }}>
              Measurable results that speak for themselves
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={stat.label}>
                <Grow in timeout={800 + index * 200}>
                  <Card
                    sx={{
                      textAlign: "center",
                      p: 5,
                      height: "100%",
                      borderRadius: 4,
                      background:
                        "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                      border: `2px solid ${stat.color}20`,
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": {
                        transform: "translateY(-20px) scale(1.05)",
                        boxShadow: `0 30px 80px ${stat.color}30`,
                        background: `${stat.color}05`,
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
                        boxShadow: `0 15px 40px ${stat.color}40`,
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
                      {stat.number}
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
        </Container>
      </Box>

      {/* Values Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Box sx={{ textAlign: "center", mb: 10 }}>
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
            Our Core Values
          </Typography>
          <Typography variant="h5" sx={{ color: "text.secondary" }}>
            The principles that guide everything we do
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            gap: 3, // space between cards
          }}
        >
          {values.map((value, index) => (
            <Zoom in timeout={800 + index * 150} key={value.title}>
              <Card
                sx={{
                  height: 300,
                  width: "300px",
                  p: 3,
                  textAlign: "center",
                  borderRadius: 4,
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                  border: `2px solid ${value.color}20`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    transform: "translateY(-8px) scale(1.02)",
                    boxShadow: `0 25px 60px ${value.color}30`,
                    background: `${value.color}05`,
                  },
                }}
              >
                <Avatar
                  sx={{
                    background: value.gradient,
                    width: 60,
                    height: 60,
                    mx: "auto",
                    mb: 3,
                    boxShadow: `0 15px 40px ${value.color}40`,
                  }}
                >
                  {React.cloneElement(value.icon, { sx: { fontSize: 30 } })}
                </Avatar>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                    color: value.color,
                  }}
                >
                  {value.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "text.secondary",
                    lineHeight: 1.7,
                  }}
                >
                  {value.description}
                </Typography>
              </Card>
            </Zoom>
          ))}
        </Box>
      </Container>

      {/* Team Section */}
      <Box
        sx={{
          background:
            "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #f1f5f9 100%)",
          py: 12,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 10 }}>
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
              Meet Our Expert Team
            </Typography>
            <Typography variant="h5" sx={{ color: "text.secondary" }}>
              Passionate professionals dedicated to your success
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              gap: 3, // space between cards
            }}
          >
            {team.map((member, index) => (
              <Zoom in timeout={800 + index * 200} key={member.name}>
                <Card
                  sx={{
                    height: 420,
                    width: "400px",
                    p: 3,
                    textAlign: "center",
                    borderRadius: 4,
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    border: `2px solid ${member.color}20`,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      transform: "translateY(-6px) scale(1.01)",
                      boxShadow: `0 25px 60px ${member.color}30`,
                      background: `${member.color}05`,
                    },
                  }}
                >
                  <Box sx={{ position: "relative", mb: 4 }}>
                    <Avatar
                      src={member.image}
                      sx={{
                        width: 100,
                        height: 100,
                        mx: "auto",
                        border: `4px solid ${member.color}30`,
                        boxShadow: `0 15px 40px ${member.color}30`,
                      }}
                    />
                    <Avatar
                      sx={{
                        position: "absolute",
                        bottom: -8,
                        right: "50%",
                        transform: "translateX(50%)",
                        background: `linear-gradient(135deg, ${member.color} 0%, ${member.color}dd 100%)`,
                        width: 32,
                        height: 32,
                        border: "3px solid white",
                      }}
                    >
                      <Star sx={{ fontSize: 16 }} />
                    </Avatar>
                  </Box>

                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      mb: 1,
                      color: member.color,
                    }}
                  >
                    {member.name}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "text.primary",
                      fontWeight: 600,
                      mb: 2,
                    }}
                  >
                    {member.role}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.secondary",
                      mb: 3,
                      lineHeight: 1.6,
                    }}
                  >
                    {member.bio}
                  </Typography>

                  <Stack spacing={1}>
                    {member.specialties.map((specialty) => (
                      <Chip
                        key={specialty}
                        label={specialty}
                        size="small"
                        sx={{
                          background: `${member.color}15`,
                          color: member.color,
                          fontWeight: 600,
                          fontSize: "0.7rem",
                        }}
                      />
                    ))}
                  </Stack>
                </Card>
              </Zoom>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Timeline Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Box sx={{ textAlign: "center", mb: 10 }}>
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
            Our Journey
          </Typography>
          <Typography variant="h5" sx={{ color: "text.secondary" }}>
            Key milestones in our growth story
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {milestones.map((milestone, index) => (
            <Grid item xs={12} sm={6} md={6} lg={4} key={milestone.year}>
              <Fade in timeout={800 + index * 200}>
                <Card
                  sx={{
                    height: "100%",
                    p: 3,
                    borderRadius: 4,
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    border: "2px solid rgba(59, 130, 246, 0.1)",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      transform: "translateY(-6px) scale(1.01)",
                      boxShadow: "0 25px 60px rgba(59, 130, 246, 0.2)",
                    },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                    <Avatar
                      sx={{
                        background:
                          "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                        width: 50,
                        height: 50,
                        mr: 3,
                      }}
                    >
                      {React.cloneElement(milestone.icon, {
                        sx: { fontSize: 24 },
                      })}
                    </Avatar>
                    <Typography
                      variant="h6"
                      sx={{
                        background:
                          "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {milestone.year}
                    </Typography>
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      mb: 2,
                      color: "#3b82f6",
                    }}
                  >
                    {milestone.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.secondary",
                      lineHeight: 1.6,
                    }}
                  >
                    {milestone.description}
                  </Typography>
                </Card>
              </Fade>
            </Grid>
          ))}
        </Grid>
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
            <Box sx={{ mb: 6 }}>
              <RocketLaunch
                sx={{
                  fontSize: 100,
                  mb: 4,
                  color: "#fbbf24",
                  animation: "bounce 2s infinite",
                  "@keyframes bounce": {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-30px)" },
                  },
                }}
              />
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  mb: 4,
                  textShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
                }}
              >
                Ready to Start Your Success Story?
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  mb: 8,
                  opacity: 0.9,
                  lineHeight: 1.6,
                }}
              >
                Join thousands of satisfied clients who have transformed their
                lives with our expert guidance.
              </Typography>
            </Box>
          </Fade>

          <Zoom in timeout={1200}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={4}
              sx={{ justifyContent: "center" }}
            >
              <Button
                component={Link}
                to="/contact"
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                sx={{
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                  color: "#1e293b",
                  px: 8,
                  py: 3,
                  borderRadius: 4,
                  fontWeight: 700,
                  fontSize: "1.3rem",
                  textTransform: "none",
                  boxShadow: "0 20px 60px rgba(255, 255, 255, 0.3)",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
                    transform: "translateY(-8px) scale(1.05)",
                    boxShadow: "0 30px 80px rgba(255, 255, 255, 0.4)",
                  },
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                Get Free Consultation
              </Button>
              <Button
                component={Link}
                to="/services"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: "rgba(255, 255, 255, 0.6)",
                  color: "white",
                  px: 8,
                  py: 3,
                  borderRadius: 4,
                  fontWeight: 700,
                  fontSize: "1.3rem",
                  textTransform: "none",
                  borderWidth: 2,
                  backdropFilter: "blur(20px)",
                  background: "rgba(255, 255, 255, 0.1)",
                  "&:hover": {
                    borderColor: "white",
                    background: "rgba(255, 255, 255, 0.2)",
                    transform: "translateY(-8px)",
                    boxShadow: "0 25px 70px rgba(255, 255, 255, 0.2)",
                  },
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                View Our Services
              </Button>
            </Stack>
          </Zoom>
        </Container>
      </Box>
    </Box>
  );
};

export default MuiAboutPage;
