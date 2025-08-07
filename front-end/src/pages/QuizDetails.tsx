// src/pages/QuizDetails.tsx
import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getQuiz } from "../services/api";
import {
  Box,
  Typography,
  Paper,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormLabel,
  Button,
  CircularProgress,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router";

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

export default function QuizDetails(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["quiz", id],
    queryFn: () => getQuiz(id!),
  });

  // Extract quiz data from API response structure
  const quiz: QuizType = data?.data || data;

  const [answers, setAnswers] = useState<{ [questionId: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Add console.log to debug
  console.log("Raw API data:", data);
  console.log("Processed quiz data:", quiz);

  // Return loading if quiz data is not ready
  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="50vh"
      >
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading quiz...</Typography>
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

  if (!quiz || !quiz.title) {
    return (
      <Box>
        <Typography variant="h4" color="error">
          Quiz not found
        </Typography>
        <Button onClick={() => navigate("/quizzes")} sx={{ mt: 2 }}>
          Back to Quizzes
        </Button>
      </Box>
    );
  }

  const handleAnswerChange = (questionId: string, selectedOption: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: selectedOption,
    }));
  };

  const handleSubmit = () => {
    let totalScore = 0;
    quiz.questions?.forEach((question) => {
      if (answers[question._id] === question.correctAnswer) {
        totalScore += question.marks;
      }
    });
    setScore(totalScore);
    setSubmitted(true);
  };

  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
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

  if (submitted) {
    return (
      <Box>
        <Typography variant="h4" gutterBottom>
          Quiz Results
        </Typography>
        <Paper sx={{ p: 3, textAlign: "center" }}>
          <Typography variant="h5" gutterBottom>
            {quiz.title}
          </Typography>
          <Typography variant="h6" color="primary" gutterBottom>
            Your Score: {score} / {quiz.totalMarks}
          </Typography>
          <Typography variant="body1" gutterBottom>
            Percentage: {Math.round((score / quiz.totalMarks) * 100)}%
          </Typography>
          <Box mt={3}>
            <Button variant="contained" onClick={resetQuiz} sx={{ mr: 2 }}>
              Retake Quiz
            </Button>
            <Button variant="outlined" onClick={() => navigate("/quizzes")}>
              Back to Quizzes
            </Button>
          </Box>
        </Paper>

        {/* Show detailed results */}
        <Box mt={3}>
          <Typography variant="h6" gutterBottom>
            Detailed Results:
          </Typography>
          {quiz.questions?.map((q, index) => (
            <Paper key={q._id} sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {index + 1}. {q.questionText}
              </Typography>
              <Typography
                color={
                  answers[q._id] === q.correctAnswer
                    ? "success.main"
                    : "error.main"
                }
              >
                Your Answer: {answers[q._id] || "Not answered"}
              </Typography>
              <Typography color="success.main">
                Correct Answer: {q.correctAnswer}
              </Typography>
              <Typography variant="caption">
                Marks: {answers[q._id] === q.correctAnswer ? q.marks : 0} /{" "}
                {q.marks}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {quiz.title}
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        Subject: {quiz.subject}
      </Typography>
      <Typography variant="subtitle2" gutterBottom>
        Total Marks: {quiz.totalMarks}
      </Typography>

      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography variant="h6" mb={2}>
          Answer the following questions:
        </Typography>

        {quiz.questions?.map((q, index) => (
          <Box key={q._id} mb={4}>
            <FormLabel component="legend" sx={{ fontWeight: "bold", mb: 1 }}>
              {index + 1}. {q.questionText} (Marks: {q.marks})
            </FormLabel>

            <RadioGroup
              value={answers[q._id] || ""}
              onChange={(e) => handleAnswerChange(q._id, e.target.value)}
            >
              {q.options.map((opt, idx) => (
                <FormControlLabel
                  key={idx}
                  value={opt}
                  control={<Radio />}
                  label={opt}
                />
              ))}
            </RadioGroup>
          </Box>
        ))}

        <Box display="flex" justifyContent="space-between" mt={4}>
          <Button variant="outlined" onClick={() => navigate("/quizzes")}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={Object.keys(answers).length === 0}
          >
            Submit Quiz
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
