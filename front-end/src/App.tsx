import { lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

const LayOut = lazy(() => import("./components/Layout"));
const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Announcement = lazy(() => import("./pages/Announcement"));
const Quiz = lazy(() => import("./pages/Quiz"));
const QuizDetails = lazy(() => import("./pages/QuizDetails.tsx"));
const RequireAuth = lazy(() => import("./components/RequireAuth"));
const EditQuiz = lazy(() => import("./pages/EditQuiz"));
const CreateQuiz = lazy(() => import("./pages/CreateQuiz"));

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            element={
              <RequireAuth>
                <LayOut />
              </RequireAuth>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/announce" element={<Announcement />} />
            <Route path="/quizzes" element={<Quiz />} />
            <Route path="/quiz/:id" element={<QuizDetails />} />
            <Route path="/quiz/edit/:id" element={<EditQuiz />} />
            <Route path="/quiz/create" element={<CreateQuiz />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
