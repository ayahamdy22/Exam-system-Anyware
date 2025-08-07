import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Grid,
  Paper,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getQuiz, updateQuiz } from "../services/api";

type QuestionType = {
  _id?: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  marks: number;
};

export default function EditQuiz(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackSeverity, setSnackSeverity] = useState<"success" | "error">(
    "success"
  );

  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    questions: [] as QuestionType[],
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["quiz", id],
    queryFn: () => getQuiz(id!),
  });

  useEffect(() => {
    if (data?.data) {
      const quiz = data.data;
      setFormData({
        title: quiz.title,
        subject: quiz.subject,
        questions: quiz.questions,
      });
    }
  }, [data]);

  const updateMutation = useMutation({
    mutationFn: async () => await updateQuiz(id!, formData),
    onSuccess: () => {
      queryClient.invalidateQueries(["quizzes"]);
      queryClient.invalidateQueries(["quiz", id]);
      setSnackMessage("Quiz updated successfully!");
      setSnackSeverity("success");
      setSnackOpen(true);
      setTimeout(() => navigate("/quizzes"), 2000);
    },
    onError: () => {
      setSnackMessage("Failed to update quiz. Please try again.");
      setSnackSeverity("error");
      setSnackOpen(true);
    },
  });

  const handleQuestionChange = (
    index: number,
    field: keyof QuestionType,
    value: any
  ) => {
    const updatedQuestions = [...formData.questions];
    updatedQuestions[index] = { ...updatedQuestions[index], [field]: value };
    setFormData({ ...formData, questions: updatedQuestions });
  };

  const handleOptionChange = (
    questionIndex: number,
    optionIndex: number,
    value: string
  ) => {
    const updatedQuestions = [...formData.questions];
    const updatedOptions = [...updatedQuestions[questionIndex].options];
    updatedOptions[optionIndex] = value;
    updatedQuestions[questionIndex] = {
      ...updatedQuestions[questionIndex],
      options: updatedOptions,
    };
    setFormData({ ...formData, questions: updatedQuestions });
  };

  const addQuestion = () => {
    setFormData({
      ...formData,
      questions: [
        ...formData.questions,
        {
          questionText: "",
          options: ["", "", "", ""],
          correctAnswer: "",
          marks: 1,
        },
      ],
    });
  };

  const removeQuestion = (index: number) => {
    if (formData.questions.length > 1) {
      const updatedQuestions = formData.questions.filter((_, i) => i !== index);
      setFormData({ ...formData, questions: updatedQuestions });
    }
  };

  const handleSubmit = () => {
    if (!formData.title.trim() || !formData.subject.trim()) {
      setSnackMessage("Please fill in title and subject.");
      setSnackSeverity("error");
      setSnackOpen(true);
      return;
    }

    for (let i = 0; i < formData.questions.length; i++) {
      const question = formData.questions[i];
      if (
        !question.questionText.trim() ||
        question.options.some((opt) => !opt.trim()) ||
        !question.correctAnswer.trim() ||
        question.marks <= 0
      ) {
        setSnackMessage(`Please complete all fields for question ${i + 1}.`);
        setSnackSeverity("error");
        setSnackOpen(true);
        return;
      }
    }

    updateMutation.mutate();
  };

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="50vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box>
        <Typography variant="h4" color="error">
          Error loading quiz
        </Typography>
        <Button onClick={() => navigate("/quizzes")} sx={{ mt: 2 }}>
          Back to Quizzes
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Edit Quiz
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField
              label="Quiz Title"
              fullWidth
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              label="Subject"
              fullWidth
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              required
            />
          </Grid>
        </Grid>
      </Paper>

      {Array.isArray(formData.questions) &&
        formData.questions.map((question, questionIndex) => (
          <Paper key={question._id || questionIndex} sx={{ p: 3, mb: 3 }}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={2}
            >
              <Typography variant="h6">Question {questionIndex + 1}</Typography>
              {formData.questions.length > 1 && (
                <IconButton
                  onClick={() => removeQuestion(questionIndex)}
                  color="error"
                >
                  <DeleteIcon />
                </IconButton>
              )}
            </Box>

            <TextField
              label="Question Text"
              fullWidth
              multiline
              rows={2}
              value={question.questionText}
              onChange={(e) =>
                handleQuestionChange(
                  questionIndex,
                  "questionText",
                  e.target.value
                )
              }
              sx={{ mb: 2 }}
              required
            />

            <Grid container spacing={2} sx={{ mb: 2 }}>
              {question.options.map((option, optionIndex) => (
                <Grid item xs={12} sm={6} key={optionIndex}>
                  <TextField
                    label={`Option ${optionIndex + 1}`}
                    fullWidth
                    value={option}
                    onChange={(e) =>
                      handleOptionChange(
                        questionIndex,
                        optionIndex,
                        e.target.value
                      )
                    }
                    required
                  />
                </Grid>
              ))}
            </Grid>

            <Grid container spacing={2}>
              <Grid item xs={12} md={8}>
                <TextField
                  label="Correct Answer"
                  fullWidth
                  value={question.correctAnswer}
                  onChange={(e) =>
                    handleQuestionChange(
                      questionIndex,
                      "correctAnswer",
                      e.target.value
                    )
                  }
                  required
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Marks"
                  type="number"
                  fullWidth
                  value={question.marks}
                  onChange={(e) =>
                    handleQuestionChange(
                      questionIndex,
                      "marks",
                      Number(e.target.value)
                    )
                  }
                  inputProps={{ min: 1 }}
                  required
                />
              </Grid>
            </Grid>
          </Paper>
        ))}

      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={addQuestion}
        >
          Add Question
        </Button>

        <Box>
          <Button onClick={() => navigate("/quizzes")} sx={{ mr: 2 }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={updateMutation.isPending}
          >
            {updateMutation.isPending ? "Updating..." : "Update Quiz"}
          </Button>
        </Box>
      </Box>

      <Snackbar
        open={snackOpen}
        autoHideDuration={4000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity={snackSeverity} sx={{ width: "100%" }}>
          {snackMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
