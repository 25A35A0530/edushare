import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import EnrolledCourses from "./pages/EnrolledCourses";
import CompletedCourses from "./pages/CompletedCourses";
import Profile from "./pages/Profile";
import CoursePlayer from "./pages/CoursePlayer";
import QuizPage from "./pages/QuizPage";
import ResultPage from "./pages/ResultPage";
import CreateCourse from "./pages/CreateCourse";
import MyCourses from "./pages/MyCourses";
import AddQuiz from "./pages/AddQuiz";
import EditProfile from "./pages/EditProfile";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reset" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-course" element={<CreateCourse />} />
        <Route path="/my-courses" element={<MyCourses />} />
        <Route path="/enrolled" element={<EnrolledCourses />} />
        <Route path="/add-quiz/:courseId" element={<AddQuiz />} />
        <Route path="/completed" element={<CompletedCourses />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/course/:courseId" element={<CoursePlayer />} />
        <Route path="/quiz/:courseId" element={<QuizPage />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="/edit-profile" element={<EditProfile />} />
      </Routes>
    </Router>
  );
}

export default App;