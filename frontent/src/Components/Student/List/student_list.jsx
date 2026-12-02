// build In
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
// local
import style from "./student_list.module.css";
import Student_List_Pagination from "./student_list_pagination";
import { student_email_password } from "../../../API Layer/api";
import { StudentContext } from "../../Context/student_context";

function Student_List() {
  // Global States
  const { student_fetch_data, setEdit_student_data, StudentDeleteRow } =
    useContext(StudentContext);
  // Local States
  const [isSending, setIsSending] = useState(false);

  // Others
  const navigate = useNavigate();

  // functions
  const handle_password_submit = async (email) => {
    try {
      toast.success("Please wait...");
      const { success, response, status } = await student_email_password({
        email: email,
      });

      if (status === 401) {
        navigate("/login");
        return;
      }

      if (success) {
        setIsSending(true);
      }
    } catch (err) {
      console.error("Runtime error:", err);
      toast.error("Internal error. Please try again submit");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <div className={style.container}>
        {student_fetch_data.length === 0 ? (
          <h2 className={style.heading}>No Student Lists</h2>
        ) : (
          <>
            <h2 className={style.heading}>Student Lists</h2>
            <table className={style.table_tag}>
              <thead>
                <tr>
                  <th className={style.thstyle}>Name</th>
                  <th className={style.thstyle}>Email</th>
                  <th className={style.thstyle}>Degree</th>
                  <th className={style.thstyle}>Date of Birth</th>
                  <th className={style.thstyle}>Action</th>
                  <th className={style.thstyle}>Password</th>
                </tr>
              </thead>
              <tbody>
                {student_fetch_data.map((user, i) => (
                  <tr key={i}>
                    <td className={style.tdstyle}>{`${user.name}`}</td>
                    <td className={style.tdstyle}>{user.email}</td>
                    <td className={style.tdstyle}>{user.degree}</td>
                    <td className={style.tdstyle}>
                      {" "}
                      {user.date_of_birth
                        ? new Date(user.date_of_birth).toLocaleDateString(
                            "en-CA"
                          )
                        : ""}
                    </td>
                    <td style={{ width: "21%" }} className={style.tdstyle}>
                      <button
                        className={style.btn}
                        onClick={() => {
                          setEdit_student_data({
                            ...user,
                            date_of_birth: user.date_of_birth
                              ? new Date(user.date_of_birth)
                                  .toISOString()
                                  .split("T")[0]
                              : "",
                          });
                          navigate("/home/update-student");
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className={style.btn}
                        onClick={() => {
                          StudentDeleteRow(user._id);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                    <td style={{ width: "15%" }}>
                      <button
                        className={style.btn}
                        onClick={() => {
                          handle_password_submit(user.email);
                        }}
                        disabled={isSending}
                      >
                        {isSending ? "Sending..." : "Get Password"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        <div>
          <Student_List_Pagination />
        </div>
          </>
        )}
      </div>
    </>
  );
}

export default Student_List;
