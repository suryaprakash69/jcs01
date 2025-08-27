import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  MenuItem,
  Avatar,
  Chip,
  Stack,
  Paper,
  Alert,
  CircularProgress,
  useTheme,
  useMediaQuery,
  Fade,
  Slide,
  Zoom,
  Grow,
} from "@mui/material";
import {
  Email,
  Phone,
  LocationOn,
  Send,
  Person,
  Message,
  Schedule,
  CheckCircle,
  Star,
  Language,
  CalendarToday,
  FlashOn,
  AutoAwesome,
  SupportAgent,
  Favorite,
  RocketLaunch,
} from "@mui/icons-material";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

const MuiContactPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    setIsVisible(true);
  }, []);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const contactInfo = [
    {
      icon: <Email sx={{ fontSize: 40 }} />,
      title: "Email Us",
      value: "info@jayamconsultant.com",
      description: "Send us an email anytime",
      color: "#3b82f6",
      gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
      action: "mailto:info@jayamconsultant.com",
    },
    {
      icon: <Phone sx={{ fontSize: 40 }} />,
      title: "Call Us",
      value: "+91 12345 67890",
      description: "Mon-Fri from 9am to 6pm",
      color: "#14b8a6",
      gradient: "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
      action: "tel:+911234567890",
    },
    {
      icon: <LocationOn sx={{ fontSize: 40 }} />,
      title: "Visit Us",
      value: "Business District, Mumbai",
      description: "Come visit our office",
      color: "#8b5cf6",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
      action: "#",
    },
  ];

  const services = [
    "Education Consultancy",
    "Job Consultancy",
    "Web Services",
    "Digital Marketing",
    "General Inquiry",
  ];

  const faqs = [
    {
      question: "How long does the consultation process take?",
      answer:
        "Our initial consultation typically takes 60-90 minutes, followed by a customized action plan within 48 hours.",
      icon: <Schedule />,
    },
    {
      question: "Do you offer online consultations?",
      answer:
        "Yes! We provide both in-person and online consultations via video calls to accommodate clients worldwide.",
      icon: <Language />,
    },
    {
      question: "What is your success rate?",
      answer:
        "We maintain a 98% client satisfaction rate with measurable results achieved within the agreed timeframe.",
      icon: <Star />,
    },
    {
      question: "Are there any hidden fees?",
      answer:
        "No hidden fees. We provide transparent pricing upfront with detailed breakdown of all services included.",
      icon: <CheckCircle />,
    },
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[\d\s-()]+$/.test(formData.phone)) {
      newErrors.phone = "Phone number is invalid";
    }

    if (!formData.service) {
      newErrors.service = "Please select a service";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange =
    (field: keyof FormData) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));

      if (errors[field]) {
        setErrors((prev) => ({
          ...prev,
          [field]: undefined,
        }));
      }
    };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });

      // Hide success message after 5 seconds
      setTimeout(() => setShowSuccess(false), 5000);
    }, 1500);
  };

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
              "radial-gradient(circle at 30% 70%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(236, 72, 153, 0.2) 0%, transparent 50%)",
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
                <SupportAgent
                  sx={{
                    fontSize: 100,
                    mb: 4,
                    color: "#fbbf24",
                    animation: "pulse 2s infinite",
                    "@keyframes pulse": {
                      "0%, 100%": { transform: "scale(1)" },
                      "50%": { transform: "scale(1.1)" },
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
                Get In Touch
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
                Ready to transform your future? Let's discuss how our expert
                consultants can help you achieve your goals.
              </Typography>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* Contact Information */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Grid container spacing={4} sx={{ mb: 12 }}>
          {contactInfo.map((info, index) => (
            <Grid item xs={12} md={4} key={info.title}>
              <Grow in timeout={800 + index * 200}>
                <Card
                  sx={{
                    height: "100%",
                    p: 4,
                    textAlign: "center",
                    borderRadius: 4,
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    border: `2px solid ${info.color}20`,
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      transform: "translateY(-8px) scale(1.02)",
                      boxShadow: `0 25px 60px ${info.color}30`,
                      background: `${info.color}05`,
                    },
                  }}
                >
                  <Avatar
                    sx={{
                      background: info.gradient,
                      width: 64,
                      height: 64,
                      mx: "auto",
                      mb: 3,
                      boxShadow: `0 15px 40px ${info.color}40`,
                    }}
                  >
                    {info.icon}
                  </Avatar>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      mb: 2,
                      color: info.color,
                    }}
                  >
                    {info.title}
                  </Typography>
                  <Typography
                    component="a"
                    href={info.action}
                    variant="h6"
                    sx={{
                      color: "text.primary",
                      textDecoration: "none",
                      fontWeight: 600,
                      display: "block",
                      mb: 2,
                      "&:hover": {
                        color: info.color,
                      },
                      transition: "color 0.3s ease",
                    }}
                  >
                    {info.value}
                  </Typography>
                  <Typography variant="body1" sx={{ color: "text.secondary" }}>
                    {info.description}
                  </Typography>
                </Card>
              </Grow>
            </Grid>
          ))}
        </Grid>

          {/* Contact Form */}
          <Slide direction="right" in={isVisible} timeout={800}>
            <Card
              sx={{
                flex: 1,
                p: 4,
                borderRadius: 4,
                background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                border: "2px solid rgba(59, 130, 246, 0.1)",
                boxShadow: "0 20px 60px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Avatar
                    sx={{
                      background:
                        "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                      mr: 2,
                      width: 40,
                      height: 40,
                    }}
                  >
                    <AutoAwesome sx={{ fontSize: 20 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                      Send Us a Message
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
                      Fill out the form below and we'll get back to you within
                      24 hours.
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Success Alert */}
              {showSuccess && (
                <Zoom in timeout={500}>
                  <Alert
                    severity="success"
                    icon={<CheckCircle />}
                    sx={{
                      mb: 3,
                      borderRadius: 3,
                      "& .MuiAlert-icon": { fontSize: 20 },
                    }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Thank you! Your message has been sent successfully. We'll
                      get back to you soon.
                    </Typography>
                  </Alert>
                </Zoom>
              )}

              {/* Form */}
              <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={2}>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    sx={{ width: "100%" }}
                  >
                    <TextField
                      fullWidth
                      label="Full Name"
                      value={formData.name}
                      onChange={handleInputChange("name")}
                      error={!!errors.name}
                      helperText={errors.name}
                      InputProps={{
                        startAdornment: (
                          <Person sx={{ color: "text.secondary", mr: 2 }} />
                        ),
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 3,
                          height: 56,
                          "&:hover fieldset": { borderColor: "#3b82f6" },
                        },
                      }}
                    />
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange("email")}
                      error={!!errors.email}
                      helperText={errors.email}
                      InputProps={{
                        startAdornment: (
                          <Email sx={{ color: "text.secondary", mr: 2 }} />
                        ),
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 3,
                          height: 56,
                          "&:hover fieldset": { borderColor: "#3b82f6" },
                        },
                      }}
                    />
                  </Stack>

                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    sx={{ width: "100%" }}
                  >
                    <TextField
                      fullWidth
                      label="Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange("phone")}
                      error={!!errors.phone}
                      helperText={errors.phone}
                      InputProps={{
                        startAdornment: (
                          <Phone sx={{ color: "text.secondary", mr: 2 }} />
                        ),
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 3,
                          height: 56,
                          "&:hover fieldset": { borderColor: "#3b82f6" },
                        },
                      }}
                    />
                    <TextField
                      fullWidth
                      select
                      label="Service Interested"
                      value={formData.service}
                      onChange={handleInputChange("service")}
                      error={!!errors.service}
                      helperText={errors.service}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 3,
                          height: 56,
                          "&:hover fieldset": { borderColor: "#3b82f6" },
                        },
                      }}
                    >
                      {services.map((service) => (
                        <MenuItem key={service} value={service}>
                          {service}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Stack>

                  <TextField
                    fullWidth
                    multiline
                    rows={6}
                    label="Message"
                    value={formData.message}
                    onChange={handleInputChange("message")}
                    error={!!errors.message}
                    helperText={errors.message}
                    placeholder="Tell us about your goals and how we can help..."
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 3,
                        "&:hover fieldset": { borderColor: "#3b82f6" },
                      },
                    }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={isSubmitting}
                    endIcon={
                      isSubmitting ? (
                        <CircularProgress size={20} />
                      ) : (
                        <RocketLaunch />
                      )
                    }
                    sx={{
                      alignSelf: "flex-start",
                      px: 6,
                      py: 2.5,
                      borderRadius: 4,
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      textTransform: "none",
                      background:
                        "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                      boxShadow: "0 15px 40px rgba(59, 130, 246, 0.4)",
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                        transform: "translateY(-2px) scale(1.01)",
                        boxShadow: "0 25px 60px rgba(59, 130, 246, 0.6)",
                      },
                      "&:disabled": {
                        background:
                          "linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)",
                      },
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  >
                    {isSubmitting ? "Sending Message..." : "Send Message"}
                  </Button>
                </Stack>
              </Box>
            </Card>
          </Slide>
        {/* Main Contact Form */}
        <Grid container spacing={8}>

          {/* Additional Information */}
          <Grid item xs={12} lg={4} sx={{mt:2}}>
            <Stack spacing={4}>
              {/* Why Choose Us */}
              <Fade in timeout={1000}>
                <Card
                  sx={{
                    p: 5,
                    borderRadius: 4,
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    border: "2px solid rgba(59, 130, 246, 0.1)",
                  }}
                >
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      mb: 4,
                      color: "#3b82f6",
                    }}
                  >
                    Why Choose Us?
                  </Typography>
                  <Stack spacing={4}>
                    <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                      <Avatar
                        sx={{
                          background:
                            "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                          width: 50,
                          height: 50,
                          mr: 3,
                        }}
                      >
                        <FlashOn />
                      </Avatar>
                      <Box>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 600, mb: 1 }}
                        >
                          Fast Response
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: "text.secondary" }}
                        >
                          We respond to all inquiries within 24 hours
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                      <Avatar
                        sx={{
                          background:
                            "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
                          width: 50,
                          height: 50,
                          mr: 3,
                        }}
                      >
                        <Star />
                      </Avatar>
                      <Box>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 600, mb: 1 }}
                        >
                          Expert Team
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: "text.secondary" }}
                        >
                          Industry professionals with proven track records
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                      <Avatar
                        sx={{
                          background:
                            "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
                          width: 50,
                          height: 50,
                          mr: 3,
                        }}
                      >
                        <Language />
                      </Avatar>
                      <Box>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 600, mb: 1 }}
                        >
                          Global Reach
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: "text.secondary" }}
                        >
                          Serving clients across 15+ countries
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                      <Avatar
                        sx={{
                          background:
                            "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
                          width: 50,
                          height: 50,
                          mr: 3,
                        }}
                      >
                        <CheckCircle />
                      </Avatar>
                      <Box>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 600, mb: 1 }}
                        >
                          Guaranteed Results
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: "text.secondary" }}
                        >
                          98% success rate with measurable outcomes
                        </Typography>
                      </Box>
                    </Box>
                  </Stack>
                </Card>
              </Fade>

              {/* Office Hours */}
              <Fade in timeout={1200}>
                <Card
                  sx={{
                    p: 5,
                    borderRadius: 4,
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    border: "2px solid rgba(59, 130, 246, 0.1)",
                  }}
                >
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      mb: 4,
                      color: "#3b82f6",
                    }}
                  >
                    Office Hours
                  </Typography>
                  <Stack spacing={3}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="h6" sx={{ color: "text.secondary" }}>
                        Monday - Friday
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        9:00 AM - 6:00 PM
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="h6" sx={{ color: "text.secondary" }}>
                        Saturday
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        10:00 AM - 4:00 PM
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="h6" sx={{ color: "text.secondary" }}>
                        Sunday
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Closed
                      </Typography>
                    </Box>
                  </Stack>

                  <Paper
                    sx={{
                      mt: 4,
                      p: 3,
                      borderRadius: 3,
                      background:
                        "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
                      border: "2px solid #bfdbfe",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <CalendarToday sx={{ color: "#3b82f6", mr: 2 }} />
                      <Typography
                        variant="h6"
                        sx={{ color: "#1e40af", fontWeight: 600 }}
                      >
                        Book a free consultation call
                      </Typography>
                    </Box>
                  </Paper>
                </Card>
              </Fade>

              {/* FAQ */}
              <Fade in timeout={1400}>
                <Card
                  sx={{
                    p: 5,
                    borderRadius: 4,
                    background:
                      "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                    border: "2px solid rgba(59, 130, 246, 0.1)",
                  }}
                >
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      mb: 4,
                      color: "#3b82f6",
                    }}
                  >
                    Frequently Asked Questions
                  </Typography>
                  <Stack spacing={4}>
                    {faqs.map((faq, index) => (
                      <Box key={index}>
                        <Box
                          sx={{ display: "flex", alignItems: "center", mb: 2 }}
                        >
                          <Avatar
                            sx={{
                              background:
                                "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                              width: 40,
                              height: 40,
                              mr: 2,
                            }}
                          >
                            {React.cloneElement(faq.icon, {
                              sx: { fontSize: 20 },
                            })}
                          </Avatar>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {faq.question}
                          </Typography>
                        </Box>
                        <Typography
                          variant="body1"
                          sx={{ color: "text.secondary", ml: 7 }}
                        >
                          {faq.answer}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Card>
              </Fade>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default MuiContactPage;
