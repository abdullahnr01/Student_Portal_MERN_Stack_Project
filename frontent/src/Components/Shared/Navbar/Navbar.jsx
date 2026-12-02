import styles from "./Navbar.module.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useContext } from "react";

import { TeacherContext } from "../../Context/tecaher_context";
function Navbar() {
  const { setCredentials } = useContext(TeacherContext);

  const navigate = useNavigate();
  const location = useLocation();
  // const button_setting = location.pathname.startsWith("/dashboard");
  const Teacher_token = localStorage.getItem("token");
  const Student_token = localStorage.getItem("stdtoken");

  const isHome = location.pathname.startsWith("/home");
  const isDashboard = location.pathname.startsWith("/dashboard");

  const handleLogoClick = () => {
    if (location.pathname.startsWith("/dashboard")) {
      navigate("/dashboard");
    } else {
      navigate("/home");
    }
  };

  const handleLogout = () => {
    if (isHome) {
      if (Teacher_token) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    } else if (isDashboard) {
      if (Student_token) {
        localStorage.removeItem("stdtoken");
        navigate("/login");
      }
    } else {
      console.log("No Teacher or Student ID found in localStorage");
    }
  };
  return (
    <nav className={styles.navbar}>
      <h2
        className={styles.logo}
        onClick={handleLogoClick}
        // onClick={() => navigate("/home")}
        style={{ cursor: "pointer" }}
      >
        OneFirst
      </h2>
      <div className={styles.buttonContainer}>
    
        {(isHome || isDashboard) ? (
          <>
            <Link
              to="/login"
              className={`${styles.databasebutton} ${styles.button}`}
              onClick={handleLogout}
            >
              Log Out
            </Link>
          </>
        ) : (
          <>
            <Link to="/login" className={styles.button}>
              Login
            </Link>
            <Link
              to="/signup"
              className={`${styles.button} ${styles.signupButton}`}
              onClick={() => {
                setCredentials({
                  email: "",
                  password: "",
                });
              }}
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
