// built In
import {
  Menu,
  Home,
  UserPlus,
  User,
  ClipboardList,
  Settings,
} from "lucide-react";

import { useContext, useEffect, useState } from "react";
import { useNavigate, Link, Outlet, useLocation } from "react-router-dom";

// local
import styles from "./home.module.css";
import { StudentContext } from "../../Context/student_context";

//
function MainHome() {
  // Global States
  const { Student_data_fetching } = useContext(StudentContext);

  // Local States
  const [isOpen, setIsOpen] = useState(true);

  // Other
  useEffect(() => {
    Student_data_fetching();
  }, []);

  const navigate = useNavigate();
  const location = useLocation();
  const HomeHeading = location.pathname === "/home";
  return (
    <>
      <div className={styles.container}>
        <div
          className={`${styles.sidebar} ${
            isOpen ? styles.open : styles.closed
          }`}
        >
          <button className={styles.menuBtn} onClick={() => setIsOpen(!isOpen)}>
            <Menu size={24} />
          </button>

          {/* Sidebar */}
          <ul className={styles.navList}>
            {/* Home / Dashboard */}
            <li
              className={styles.navItem}
              onClick={() => {
                navigate("/home");
              }}
            >
              <Home />
              {isOpen && <span>Home</span>}
            </li>

            {/* Create Student / Add Info */}
            <li
              className={styles.navItem}
              onClick={() => {
                navigate("/home/create-student");
              }}
            >
              <UserPlus />
              {isOpen && <span>Create Student</span>}
            </li>

            {/* Student Lists / Info Lists */}
            <li
              className={styles.navItem}
              onClick={() => {
                navigate("/home/student-lists");
              }}
            >
              <ClipboardList />
              {isOpen && <span>Students Lists</span>}
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className={styles.mainContent}>
          {/* Header */}
          <header className={styles.header}>
            <h1 className={styles.title}>Dashboard</h1>
            <input
              type="text"
              placeholder="Search..."
              className={styles.search}
            />
          </header>
          {HomeHeading && (
            <h2 className={styles.main_h2_heading}>
              Welcome to Teacher Portal
            </h2>
          )}
          <div>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}
export default MainHome;
