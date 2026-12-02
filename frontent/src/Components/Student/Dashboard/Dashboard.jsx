// built In
import { Menu, Home, UserPlus, ClipboardList } from "lucide-react";

import { useContext, useEffect, useState } from "react";
import { useNavigate, Link, Outlet, useLocation } from "react-router-dom";

// local
import styles from "./Dashboard.module.css";
import { StudentContext } from "../../Context/student_context";

//
function Dashboard() {
  // Global States
  const { StudentInfoFetching } = useContext(StudentContext);

  // Local States
  const [isOpen, setIsOpen] = useState(true);

  // Other
  useEffect(() => {
    StudentInfoFetching();
  }, []);

  const location = useLocation();
  const dashboardHeading = location.pathname === "/dashboard";

  const navigate = useNavigate();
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
                navigate("/dashboard");
              }}
            >
              <Home />
              {isOpen && <span>Dashboard</span>}
            </li>

            {/* Create Student / Add Info */}
            <li
              className={styles.navItem}
              onClick={() => {
                navigate("/dashboard/info-form");
              }}
            >
              <UserPlus />
              {isOpen && <span>Add Info</span>}
            </li>

            {/* Student Lists / Info Lists */}
            <li
              className={styles.navItem}
              onClick={() => {
                navigate("/dashboard/info-lists");
              }}
            >
              <ClipboardList />
              {isOpen && <span>Info Lists</span>}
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
          {dashboardHeading && (
            <h2 className={styles.main_h2_heading}>
              Welcome to the Student Portal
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
export default Dashboard;
