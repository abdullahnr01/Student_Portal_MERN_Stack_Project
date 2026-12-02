import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const TeacherToken = localStorage.getItem("token");
  const StudentToken = localStorage.getItem("stdtoken");

  if (role === "teacher" && TeacherToken) {
    return children;
  }

  if (role === "student" && StudentToken) {
    return children;
  }
  return <Navigate to="/login" replace />;
};

export default ProtectedRoute;
