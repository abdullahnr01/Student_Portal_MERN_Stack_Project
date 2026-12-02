import styles from "./student_list_pagination.module.css";
import { useContext, useEffect, useState } from "react";

//
import { student_get_data } from "../../../API Layer/api";
import { StudentContext } from "../../Context/student_context";
//
function Student_List_Pagination() {
  // Global States
  const { student_delete_total_length, setStudent_fetch_data } =
    useContext(StudentContext);
  // local States
  const [totalStudentslength, settotalStudentslength] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setlimit] = useState(10);

  const totalPages = Math.ceil(totalStudentslength / limit);

  const start = (currentPage - 1) * limit + 1; // Current page ka first item
  const end = Math.min(currentPage * limit, totalStudentslength); // Last item

  const Total_Student = async () => {
    try {
      const { response, success } = await student_get_data();
      if (success && response?.data) {
        settotalStudentslength(response.data.total_student);
      }
    } catch (err) {
      console.error("Error length students:", err);
    }
  };

  const Student_fetch_pagination_data = async () => {
    try {
      const { response, success } = await student_get_data(currentPage, limit);
      if (success && response?.data) {
        const total_students = response.data.students;
        setStudent_fetch_data(total_students);
      }
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  useEffect(() => {
    Total_Student();
  }, [student_delete_total_length]);

  useEffect(() => {
    Student_fetch_pagination_data();
  }, [limit, currentPage]);

  const handleOptionChange = (e) => {
    setlimit(e.target.value);
    setCurrentPage(1);
  };

  //   console.log(limit)

  const handleDirectPageClick = (page) => {
    setCurrentPage(page);
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((value) => value + 1);
    }
  };

  const handleBack = () => {
    if (currentPage > 1) {
      setCurrentPage((value) => value - 1);
    }
  };



  return (
    <div className={styles.paginationWrapper}>
      <div className={styles.leftControls}>
        <label htmlFor="rowsPerPage" className={styles.rowsLabel}>
          Rows per page:
          <select
            id="rowsPerPage"
            className={styles.rowsSelect}
            aria-label="Rows per page"
            value={limit}
            onChange={handleOptionChange}
          >
            <option value="10">10</option>
            <option value="15">15</option>
            <option value="20">20</option>
            <option value="25">25</option>
            <option value="30">30</option>
          </select>
        </label>
      </div>

      {/* CENTER: Pagination buttons */}
      <div className={styles.centerControls}>
        <nav aria-label="Pagination">
          <ul id="pagination" className={styles.pagination}>
            {/* Prev Button */}
            <li
              className={`${styles.pageItem} ${
                currentPage === 1 ? styles.disabled : ""
              }`}
            >
              <button
                className={styles.pageBtn}
                disabled={currentPage === 1}
                onClick={handleBack}
              >
                Prev
              </button>
            </li>

            {/* Page Number Buttons */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pages) => (
                <li
                  key={pages}
                  className={`${styles.pageItem} ${
                    currentPage === pages ? styles.active : ""
                  }`}
                >
                  <button
                    className={`${styles.pageBtn} ${
                      currentPage === pages ? styles.active : ""
                    }`}
                    onClick={() => handleDirectPageClick(pages)}
                  >
                    {pages}
                  </button>
                </li>
              )
            )}

            {/* Next Button */}
            <li
              className={`${styles.pageItem} ${
                currentPage === totalPages ? styles.disabled : ""
              }`}
            >
              <button
                className={styles.pageBtn}
                disabled={currentPage === totalPages}
                onClick={handleNext}
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* RIGHT: Showing info */}
      <div className={styles.rightInfo}>
        <span id="showingInfo">
          Showing {start}–{end} of {totalStudentslength}
        </span>
      </div>
    </div>
  );
}

export default Student_List_Pagination;
