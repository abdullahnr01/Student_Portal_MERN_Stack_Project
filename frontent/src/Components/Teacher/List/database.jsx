import { useState, useContext, useEffect } from "react";
import style from "./database.module.css";
import { useNavigate } from "react-router-dom";

import { TeacherContext } from "../../Context/tecaher_context";

//
function Database() {
  const { teacher_fetch_data, Teacher_data_fetching, Teacher_Delete_Row } =
    useContext(TeacherContext);

  useEffect(() => {
    Teacher_data_fetching();
  }, []);
  const navigate = useNavigate();

  return (
    <>
      <div className={style.main_div}>
        {teacher_fetch_data.length === 0 ? (
          <h2 className={style.head}>No Teacher Data</h2>
        ) : (
          <div>
            <h2 className={style.heading}>Teacher Data</h2>
            <table className={style.table_tag}>
              <thead>
                <tr>
                  <th className={style.thstyle}>Full Name</th>
                  <th className={style.thstyle}>Email</th>
                  {/* <th className={style.thstyle}>Password</th> */}
                  <th className={style.thstyle}>Action</th>
                </tr>
              </thead>
              <tbody>
                {teacher_fetch_data.map((user, i) => (
                  <tr key={i}>
                    <td className={style.tdstyle}>
                      {`${user.firstname} ${user.lastname}`}
                    </td>
                    <td className={style.tdstyle}>{user.email}</td>
                    {/* <td className={style.tdstyle}>{user.password}</td> */}
                    <td style={{ width: "25%" }} className={style.tdstyle}>
                      <button
                        className={style.btn}
                        onClick={() => {
                          console.log(user);
                          // edit_row(user);
                          navigate("/update");
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className={style.btn}
                        onClick={() => {
                          Teacher_Delete_Row(user._id);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export default Database;
