import {
  Box,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Card,
  CardContent,
  CardActions,
  Grid,
  Chip,
  Avatar,
  Paper,
  Container,
  Fab,
  Skeleton,
  LinearProgress,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  PlayArrow as PlayArrowIcon,
  Quiz as QuizIcon,
  School as SchoolIcon,
  Assessment as AssessmentIcon,
  TrendingUp,
  Star,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllQuizzes, deleteQuiz } from "../services/api";
import { useState } from "react";

type QuestionType = {
  _id: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  marks: number;
};

type QuizType = {
  _id: string;
  title: string;
  subject: string;
  totalMarks: number;
  questions: QuestionType[];
};

export default function AllQuizzes(): JSX.Element {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState<QuizType | null>(null);
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["quizzes"],
    queryFn: getAllQuizzes,
  });

  const quizzes: QuizType[] = Array.isArray(data) ? data : data?.data || [];

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => await deleteQuiz(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["quizzes"]);
      setSnackMessage("The test has been deleted successfully!");
      setSnackOpen(true);
      setDeleteOpen(false);
      setSelectedQuiz(null);
    },
    onError: () => {
      setSnackMessage("Failed to delete the test. Please try again");
      setSnackOpen(true);
    },
  });

  const handleDeleteOpen = (quiz: QuizType) => {
    setSelectedQuiz(quiz);
    setDeleteOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedQuiz) {
      deleteMutation.mutate(selectedQuiz._id);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteOpen(false);
    setSelectedQuiz(null);
  };

  const LoadingSkeleton = () => (
    <Grid container spacing={3}>
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <Grid item xs={12} sm={6} md={4} key={item}>
          <Card elevation={2}>
            <CardContent>
              <Skeleton variant="text" width="80%" height={30} />
              <Skeleton
                variant="rectangular"
                width={60}
                height={24}
                sx={{ my: 1 }}
              />
              <Skeleton variant="text" width="60%" height={20} />
              <Skeleton variant="text" width="40%" height={20} />
            </CardContent>
            <CardActions>
              <Skeleton variant="rectangular" width={100} height={36} />
              <Box flexGrow={1} />
              <Skeleton variant="circular" width={40} height={40} />
              <Skeleton variant="circular" width={40} height={40} />
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  if (isLoading) {
    return (
      <Box
        sx={{
          background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
          minHeight: "100vh",
          p: { xs: 2, md: 3 },
        }}
      >
        <Container maxWidth="lg">
          {/* Header Skeleton */}
          <Paper
            elevation={0}
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              p: 4,
              borderRadius: 3,
              mb: 4,
            }}
          >
            <Skeleton
              variant="text"
              width="300px"
              height={40}
              sx={{ bgcolor: "rgba(255,255,255,0.1)" }}
            />
            <Skeleton
              variant="text"
              width="200px"
              height={25}
              sx={{ bgcolor: "rgba(255,255,255,0.1)" }}
            />
          </Paper>

          <LoadingSkeleton />
        </Container>
      </Box>
    );
  }

  if (isError) {
    return (
      <Box
        sx={{
          background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
          minHeight: "100vh",
          p: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Paper
          elevation={4}
          sx={{
            p: 4,
            textAlign: "center",
            borderRadius: 3,
            background: "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)",
            color: "white",
          }}
        >
          <Avatar
            sx={{
              width: 80,
              height: 80,
              background: "rgba(255,255,255,0.2)",
              mx: "auto",
              mb: 2,
            }}
          >
            <WarningIcon sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h4" gutterBottom>
            ⚠️ Failed to load tests
          </Typography>
          <Typography variant="body1" mb={3}>
            Error loading data
          </Typography>
          <Button
            onClick={() => window.location.reload()}
            variant="contained"
            sx={{
              background: "white",
              color: "#ff6b6b",
              "&:hover": { background: "#f0f0f0" },
            }}
          >
            🔄 Try Again
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        minHeight: "100vh",
        p: { xs: 2, md: 3 },
      }}
    >
      <Container maxWidth="lg">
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
            <Box display="flex" alignItems="center" mb={2}>
              <Avatar
                sx={{
                  width: 50,
                  height: 50,
                  background: "rgba(255,255,255,0.2)",
                  mr: 2,
                }}
              >
                <QuizIcon sx={{ fontSize: 25 }} />
              </Avatar>
              <Box>
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                  🧠Tests
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  Manage all tests and exams
                </Typography>
              </Box>
            </Box>

            <Box display="flex" alignItems="center" gap={2} mt={3}>
              <Chip
                icon={<TrendingUp />}
                label={`${quizzes.length} Tests`}
                sx={{
                  backgroundColor: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: "bold",
                }}
              />
              <Chip
                icon={<AssessmentIcon />}
                label={`${quizzes.reduce(
                  (sum, quiz) => sum + (quiz.questions?.length || 0),
                  0
                )} Questions`}
                sx={{
                  backgroundColor: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: "bold",
                }}
              />
            </Box>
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
        </Paper>

        {/* Statistics Card */}
        <Card
          elevation={3}
          sx={{
            mb: 4,
            background: "linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)",
            color: "white",
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={3}>
                <Box textAlign="center">
                  <Typography variant="h4" fontWeight="bold">
                    {quizzes.length}
                  </Typography>
                  <Typography variant="body1">Total Tests</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={3}>
                <Box textAlign="center">
                  <Typography variant="h4" fontWeight="bold">
                    {quizzes.reduce(
                      (sum, quiz) => sum + (quiz.questions?.length || 0),
                      0
                    )}
                  </Typography>
                  <Typography variant="body1">Total Questions</Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={3}>
                <Box textAlign="center">
                  <Typography variant="h4" fontWeight="bold">
                    {new Set(quizzes.map((quiz) => quiz.subject)).size}
                  </Typography>
                  <Typography variant="body1">Subjects</Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Action Bar */}
        <Card elevation={2} sx={{ mb: 3, borderRadius: 2 }}>
          <CardContent>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              gap={2}
            >
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar
                  sx={{
                    width: 35,
                    height: 35,
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  }}
                >
                  <AssessmentIcon />
                </Avatar>
                <Typography variant="h6" color="primary" fontWeight="bold">
                  Tests List
                </Typography>
              </Box>

              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => navigate("/quiz/create")}
                sx={{
                  whiteSpace: "nowrap",
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                  },
                  transition: "all 0.3s ease",
                  display: { xs: "none", sm: "flex" },
                }}
              >
                🆕 create new exam
              </Button>
            </Box>
          </CardContent>
        </Card>

        {quizzes.length === 0 ? (
          <Paper elevation={2} sx={{ borderRadius: 3 }}>
            <Box textAlign="center" py={8}>
              <Avatar
                sx={{
                  width: 100,
                  height: 100,
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  mx: "auto",
                  mb: 3,
                }}
              >
                <QuizIcon sx={{ fontSize: 50 }} />
              </Avatar>
              <Typography variant="h5" gutterBottom color="text.secondary">
                📝 No exams found
              </Typography>
              <Typography variant="body1" color="text.secondary" mb={3}>
                Start by creating your first test{" "}
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => navigate("/quiz/create")}
                sx={{
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  px: 4,
                  py: 1.5,
                }}
              >
                Create exam
              </Button>
            </Box>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {quizzes.map((quiz, index) => (
              <Grid item xs={12} sm={6} md={4} key={quiz._id}>
                <Card
                  elevation={index === 0 ? 6 : 3}
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.3s ease-in-out",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
                    },
                    border:
                      index === 0 ? "2px solid #667eea" : "1px solid #e0e0e0",
                    borderRadius: 3,
                    position: "relative",
                    overflow: "hidden",
                    background:
                      index === 0
                        ? "linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)"
                        : "white",
                  }}
                >
                  {/* New Badge for First Item */}
                  {index === 0 && (
                    <Chip
                      label="🏆 Latest"
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        color: "white",
                        fontWeight: "bold",
                        zIndex: 2,
                        boxShadow: "0 2px 8px rgba(102, 126, 234, 0.3)",
                      }}
                    />
                  )}

                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Box display="flex" alignItems="center" mb={2}>
                      <Avatar
                        sx={{
                          width: 50,
                          height: 50,
                          background:
                            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          mr: 2,
                        }}
                      >
                        <QuizIcon />
                      </Avatar>
                      <Box flex={1}>
                        <Typography
                          variant="h6"
                          gutterBottom
                          noWrap
                          sx={{
                            fontWeight: "bold",
                            color: "#333",
                          }}
                        >
                          {quiz.title}
                        </Typography>
                      </Box>
                    </Box>

                    <Chip
                      label={quiz.subject}
                      size="small"
                      icon={<SchoolIcon />}
                      sx={{
                        mb: 2,
                        background:
                          "linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)",
                        color: "white",
                        fontWeight: "bold",
                      }}
                    />

                    <Box display="flex" justifyContent="space-between" mb={2}>
                      <Box textAlign="center">
                        <Typography
                          variant="h6"
                          color="primary"
                          fontWeight="bold"
                        >
                          {quiz.questions?.length || 0}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Questions
                        </Typography>
                      </Box>
                      <Box textAlign="center">
                        <Typography
                          variant="h6"
                          color="primary"
                          fontWeight="bold"
                        >
                          {quiz.totalMarks}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Marks
                        </Typography>
                      </Box>
                      <Box textAlign="center">
                        <Typography
                          variant="h6"
                          color="primary"
                          fontWeight="bold"
                        >
                          {quiz.totalMarks > 0
                            ? Math.round(
                                quiz.totalMarks / (quiz.questions?.length || 1)
                              )
                            : 0}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Average Score:
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>

                  <CardActions
                    sx={{
                      justifyContent: "space-between",
                      px: 3,
                      pb: 3,
                      pt: 0,
                    }}
                  >
                    <Button
                      size="small"
                      variant="contained"
                      startIcon={<PlayArrowIcon />}
                      onClick={() => navigate(`/quiz/${quiz._id}`)}
                      sx={{
                        background:
                          "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
                        "&:hover": {
                          background:
                            "linear-gradient(135deg, #45a049 0%, #3d8b40 100%)",
                        },
                      }}
                    >
                      Start Exam
                    </Button>

                    <Box>
                      <IconButton
                        size="small"
                        onClick={() => navigate(`/quiz/edit/${quiz._id}`)}
                        sx={{
                          background:
                            "linear-gradient(135deg, #2196f3 0%, #21cbf3 100%)",
                          color: "white",
                          mr: 1,
                          width: 35,
                          height: 35,
                          "&:hover": {
                            background:
                              "linear-gradient(135deg, #1976d2 0%, #1ba3d3 100%)",
                            transform: "scale(1.1)",
                          },
                          transition: "all 0.3s ease",
                        }}
                      >
                        <EditIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleDeleteOpen(quiz)}
                        sx={{
                          background:
                            "linear-gradient(135deg, #f44336 0%, #ff6b6b 100%)",
                          color: "white",
                          width: 35,
                          height: 35,
                          "&:hover": {
                            background:
                              "linear-gradient(135deg, #d32f2f 0%, #e53935 100%)",
                            transform: "scale(1.1)",
                          },
                          transition: "all 0.3s ease",
                        }}
                      >
                        <DeleteIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Box>
                  </CardActions>

                  {/* Decorative Elements for First Card */}
                  {index === 0 && (
                    <>
                      <Box
                        sx={{
                          position: "absolute",
                          top: -20,
                          left: -20,
                          width: 60,
                          height: 60,
                          background:
                            "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
                          borderRadius: "50%",
                          zIndex: 0,
                        }}
                      />
                    </>
                  )}
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Floating Action Button for Mobile */}
        <Fab
          color="primary"
          aria-label="add"
          onClick={() => navigate("/quiz/create")}
          sx={{
            position: "fixed",
            bottom: 20,
            right: 20,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            boxShadow: "0 4px 20px rgba(102, 126, 234, 0.4)",
            "&:hover": {
              background: "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
              transform: "scale(1.1)",
            },
            transition: "all 0.3s ease",
            display: { xs: "flex", sm: "none" },
          }}
        >
          <AddIcon />
        </Fab>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteOpen}
          onClose={handleDeleteCancel}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 3,
              background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
            },
          }}
        >
          <DialogTitle sx={{ pb: 1 }}>
            <Box display="flex" alignItems="center" gap={2}>
              <Avatar
                sx={{
                  background:
                    "linear-gradient(135deg, #f44336 0%, #ff6b6b 100%)",
                  color: "white",
                }}
              >
                <WarningIcon />
              </Avatar>
              <Box>
                <Typography variant="h6" fontWeight="bold">
                  ⚠️ Confirm Deletion
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  This action cannot be undone{" "}
                </Typography>
              </Box>
            </Box>
          </DialogTitle>

          <DialogContent>
            <Paper
              elevation={1}
              sx={{ p: 2, borderRadius: 2, bgcolor: "white" }}
            >
              <Typography variant="body1" gutterBottom>
                Are you sure you want to delete the test
              </Typography>
              <Typography variant="h6" color="primary" fontWeight="bold">
                "{selectedQuiz?.title}"
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                All questions and data related to the test will be permanently
                deleted
              </Typography>
            </Paper>
          </DialogContent>

          <DialogActions sx={{ p: 3 }}>
            <Button
              onClick={handleDeleteCancel}
              variant="outlined"
              sx={{ borderRadius: 2 }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleDeleteConfirm}
              variant="contained"
              disabled={deleteMutation.isPending}
              sx={{
                background: "linear-gradient(135deg, #f44336 0%, #ff6b6b 100%)",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #d32f2f 0%, #e53935 100%)",
                },
                borderRadius: 2,
              }}
            >
              {deleteMutation.isPending
                ? "Deleting..."
                : "🗑️ Permanent Deletion"}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Success/Error Snackbar */}
        <Snackbar
          open={snackOpen}
          autoHideDuration={4000}
          onClose={() => setSnackOpen(false)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            severity={snackMessage.includes("success") ? "success" : "error"}
            sx={{
              width: "100%",
              fontWeight: "bold",
              borderRadius: 2,
            }}
          >
            {snackMessage.includes("success") ? (
              <CheckCircleIcon sx={{ mr: 1 }} />
            ) : (
              <WarningIcon sx={{ mr: 1 }} />
            )}
            {snackMessage}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}
