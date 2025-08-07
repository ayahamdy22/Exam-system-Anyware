import { Button, Typography, Box, Container } from "@mui/material";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { login } from "../store/slices/auth";

export default function Home(): JSX.Element {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    dispatch(login());
    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        height: "100vh",
        background: "linear-gradient(to right, #2193b0, #6dd5ed)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <Container maxWidth="sm">
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{ color: "#fff", fontWeight: "bold" }}
        >
          Welcome to Online Exam System
        </Typography>

        <Typography variant="body1" sx={{ color: "#f0f0f0", mb: 4 }}>
          Take quizzes, view announcements, and track your progress.
        </Typography>

        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{
            px: 4,
            py: 1.5,
            fontWeight: "bold",
            fontSize: "1.1rem",
            borderRadius: "30px",
          }}
          onClick={() => handleLogin()}
        >
          Login
        </Button>
      </Container>
    </Box>
  );
}
