import React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Box,
  Typography,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  IconButton,
  Paper,
} from "@mui/material";
import {
  Campaign as AnnouncementIcon,
  Quiz as QuizIcon,
  TrendingUp,
  Notifications,
  Star,
  AccessTime,
} from "@mui/icons-material";
import { getAllAnnouncements, getAllQuizzes } from "../services/api";

export default function Dashboard(): JSX.Element {
  const {
    data: announcements,
    isLoading: isLoadingAnnouncements,
    isError: isErrorAnnouncements,
  } = useQuery({
    queryKey: ["announcements"],
    queryFn: getAllAnnouncements,
  });

  const {
    data: quizzes,
    isLoading: isLoadingQuizzes,
    isError: isErrorQuizzes,
  } = useQuery({
    queryKey: ["quizzes"],
    queryFn: getAllQuizzes,
  });

  if (isLoadingAnnouncements || isLoadingQuizzes) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="400px"
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: 3,
          color: "white",
        }}
      >
        <CircularProgress size={60} sx={{ color: "white", mb: 2 }} />
        <Typography variant="h6">جارٍ تحميل البيانات...</Typography>
      </Box>
    );
  }

  if (isErrorAnnouncements || isErrorQuizzes) {
    return (
      <Box
        textAlign="center"
        mt={4}
        sx={{
          background: "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)",
          color: "white",
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography variant="h5" gutterBottom>
          ⚠️ حدث خطأ في تحميل البيانات
        </Typography>
        <Typography variant="body1">يرجى المحاولة مرة أخرى لاحقاً</Typography>
      </Box>
    );
  }

  const latestThree = announcements.data.slice(-3).reverse();

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        minHeight: "100vh",
        p: 3,
      }}
    >
      {/* Header Section */}
      <Paper
        elevation={0}
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          p: 4,
          borderRadius: 3,
          mb: 4,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box sx={{ position: "relative", zIndex: 2 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            🎯Control panel
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Welcome! Follow the latest ads and tests
          </Typography>
        </Box>

        {/* Background decoration */}
        <Box
          sx={{
            position: "absolute",
            top: -50,
            right: -50,
            width: 200,
            height: 200,
            background: "rgba(255,255,255,0.1)",
            borderRadius: "50%",
            zIndex: 1,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -30,
            left: -30,
            width: 150,
            height: 150,
            background: "rgba(255,255,255,0.05)",
            borderRadius: "50%",
            zIndex: 1,
          }}
        />
      </Paper>

      {/* Statistics Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={6}>
          <Card
            elevation={4}
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              position: "relative",
              overflow: "hidden",
              transition: "transform 0.3s ease-in-out",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: "0 10px 25px rgba(102, 126, 234, 0.3)",
              },
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
              >
                <Box>
                  <Typography variant="h6" gutterBottom>
                    📢 Total ads
                  </Typography>
                  <Typography variant="h3" fontWeight="bold">
                    {announcements.data.length}
                  </Typography>
                  <Chip
                    icon={<TrendingUp />}
                    label="Active"
                    size="small"
                    sx={{
                      mt: 1,
                      backgroundColor: "rgba(255,255,255,0.2)",
                      color: "white",
                    }}
                  />
                </Box>
                <Avatar
                  sx={{
                    width: 60,
                    height: 60,
                    background: "rgba(255,255,255,0.2)",
                  }}
                >
                  <AnnouncementIcon sx={{ fontSize: 30 }} />
                </Avatar>
              </Box>
            </CardContent>

            {/* Background decoration */}
            <Box
              sx={{
                position: "absolute",
                top: -20,
                right: -20,
                width: 100,
                height: 100,
                background: "rgba(255,255,255,0.1)",
                borderRadius: "50%",
              }}
            />
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={6}>
          <Card
            elevation={4}
            sx={{
              background: "linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)",
              color: "white",
              position: "relative",
              overflow: "hidden",
              transition: "transform 0.3s ease-in-out",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: "0 10px 25px rgba(33, 147, 176, 0.3)",
              },
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
              >
                <Box>
                  <Typography variant="h6" gutterBottom>
                    🧠 Total tests
                  </Typography>
                  <Typography variant="h3" fontWeight="bold">
                    {quizzes.data.length}
                  </Typography>
                  <Chip
                    icon={<Star />}
                    label="Available"
                    size="small"
                    sx={{
                      mt: 1,
                      backgroundColor: "rgba(255,255,255,0.2)",
                      color: "white",
                    }}
                  />
                </Box>
                <Avatar
                  sx={{
                    width: 60,
                    height: 60,
                    background: "rgba(255,255,255,0.2)",
                  }}
                >
                  <QuizIcon sx={{ fontSize: 30 }} />
                </Avatar>
              </Box>
            </CardContent>

            {/* Background decoration */}
            <Box
              sx={{
                position: "absolute",
                top: -20,
                right: -20,
                width: 100,
                height: 100,
                background: "rgba(255,255,255,0.1)",
                borderRadius: "50%",
              }}
            />
          </Card>
        </Grid>
      </Grid>

      {/* Latest Announcements Section */}
      <Paper
        elevation={3}
        sx={{
          p: 3,
          borderRadius: 3,
          background: "white",
          position: "relative",
        }}
      >
        <Box display="flex" alignItems="center" mb={3}>
          <Avatar
            sx={{
              width: 40,
              height: 40,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              mr: 2,
            }}
          >
            <Notifications />
          </Avatar>
          <Typography variant="h5" fontWeight="bold" sx={{ color: "#333" }}>
            🔥 The last 3 ads
          </Typography>
        </Box>

        <Box display="flex" flexDirection="column" gap={3}>
          {latestThree.map((announcement: any, index: number) => (
            <Card
              key={announcement._id}
              elevation={2}
              sx={{
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  transform: "translateX(10px)",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                },
                border: index === 0 ? "2px solid #667eea" : "1px solid #e0e0e0",
                position: "relative",
              }}
            >
              {index === 0 && (
                <Chip
                  label="🆕 New"
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    fontWeight: "bold",
                  }}
                />
              )}

              <CardContent>
                <Box display="flex" alignItems="center" gap={3}>
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      border: "3px solid #f0f0f0",
                    }}
                    src={
                      announcement.photo
                        ? `http://localhost:3000${announcement.photo}`
                        : undefined
                    }
                  >
                    {!announcement.photo && (
                      <AnnouncementIcon sx={{ fontSize: 35 }} />
                    )}
                  </Avatar>

                  <Box flex={1}>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      gutterBottom
                      sx={{ color: "#333" }}
                    >
                      {announcement.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={{
                        mb: 2,
                        lineHeight: 1.6,
                      }}
                    >
                      {announcement.content}
                    </Typography>

                    <Box display="flex" alignItems="center" gap={1}>
                      <AccessTime sx={{ fontSize: 16, color: "#999" }} />
                      <Typography variant="caption" color="text.secondary">
                        Posted recently{" "}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {latestThree.length === 0 && (
          <Box textAlign="center" py={4}>
            <Typography variant="h6" color="text.secondary">
              📭 There are no ads currently available
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
