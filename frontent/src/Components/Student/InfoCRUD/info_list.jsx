// build In
import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

// local
import { StudentContext } from "../../Context/student_context";

import style from "./info_list.module.css";
import { student_info_get_data } from "../../../API Layer/api";
function InfoList() {
  // local States
  const {
    setStudent_info_update_data,
    StudentInfoDeleteRow,

    student_info_fetch_data,
    setStudent_info_fetch_data,
  } = useContext(StudentContext);

  const [searchRoom, setSearchRoom] = useState("");
  const [searchSubject, setSearchSubject] = useState("");
  const [searchGrade, setSearchGrade] = useState("");
  const [searchAttendance, setSearchAttendance] = useState("");

  const navigate = useNavigate();

  console.log(student_info_fetch_data);
  useEffect(() => {
    const filter_data = {
      room_no: searchRoom,
      subject: searchSubject,
      grade: searchGrade,
      attendance: searchAttendance,
    };

    const fetchData = async () => {
      const { success, response } = await student_info_get_data(filter_data);
      if (success && response?.data) {
        setStudent_info_fetch_data(response.data); // ✅ data state me save
      }
    };

    fetchData();
  }, [searchRoom, searchSubject, searchGrade, searchAttendance]);

  // return (
  //   <div className={style.container}>
  //     {student_info_fetch_data.length === 0 ? (
  //       // Case: No data
  //       <h2 className={style.heading}>No Student Info List</h2>
  //     ) : (
  //       // Case: Data exists
  //       <>
  //         <h2 className={style.heading}>Student Info Lists</h2>
  //         <table className={style.table_tag}>
  //           <thead>
  //             <tr>
  //               <th className={style.thstyle}>Room No</th>
  //               <th className={style.thstyle}>Subject</th>
  //               <th className={style.thstyle}>Grade</th>
  //               <th className={style.thstyle}>Attendence</th>
  //               <th className={style.thstyle}>Action</th>
  //             </tr>

  //             <tr>
  //               <th>
  //                 <input
  //                   type="text"
  //                   placeholder="Search Room"
  //                   className={style.searchInput}
  //                   value={searchRoom}
  //                   onChange={(e) => setSearchRoom(e.target.value)}
  //                 />
  //               </th>
  //               <th>
  //                 <input
  //                   type="text"
  //                   placeholder="Search Subject"
  //                   className={style.searchInput}
  //                   value={searchSubject}
  //                   onChange={(e) => setSearchSubject(e.target.value)}
  //                 />
  //               </th>
  //               <th>
  //                 <input
  //                   type="text"
  //                   placeholder="Search Grade"
  //                   className={style.searchInput}
  //                   value={searchGrade}
  //                   onChange={(e) => setSearchGrade(e.target.value)}
  //                 />
  //               </th>
  //               <th>
  //                 <input
  //                   type="number"
  //                   placeholder="Search Attendence"
  //                   className={style.searchInput}
  //                   value={searchAttendance}
  //                   onChange={(e) =>
  //                     setSearchAttendance(e.target.value)
  //                   }
  //                 />
  //               </th>
  //               {/* <th style={{ width: "20%" }}>
  //                 <button
  //                   style={{ width: "70%" }}
  //                   className={`${style.toggleBtn} ${
  //                     isRowSearch ? style.active : ""
  //                   }`}
  //                   onClick={() => setIsRowSearch(true)}
  //                 >
  //                   Search Row-Wise
  //                 </button>
  //                 <button
  //                   className={`${style.toggleBtn} ${
  //                     !isRowSearch ? style.active : ""
  //                   }`}
  //                   onClick={() => setIsRowSearch(false)}
  //                 >
  //                   Search Column-Wise
  //                 </button>
  //               </th> */}
  //             </tr>
  //           </thead>
  //           <tbody>

  //          {student_info_fetch_data.length === 0 ?  (
  //           (searchRoom || searchSubject || searchGrade || searchAttendance) ? (
  //             <td colSpan="5" style={{ textAlign: "center" }}>
  //         No Data Found
  //       </td>
  //           ) : (
  //             student_info_fetch_data.map((user) => (
  //               <tr key={user._id}>
  //                 <td className={style.tdstyle}>{user.room_no}</td>
  //                 <td className={style.tdstyle}>{user.subject}</td>
  //                 <td className={style.tdstyle}>{user.grade}</td>
  //                 <td className={style.tdstyle}>{user.attendance}%</td>
  //                 <td>
  //                   <button
  //                     className={style.btn}
  //                     onClick={() => {
  //                       setStudent_info_update_data(user);
  //                       navigate("/dashboard/update-info-form");
  //                     }}
  //                   >
  //                     Edit
  //                   </button>
  //                   <button
  //                     className={style.btn}
  //                     onClick={() => {
  //                       StudentInfoDeleteRow(user._id);
  //                     }}
  //                   >
  //                     Delete
  //                   </button>
  //                 </td>
  //               </tr>
  //             ))
  //           )
  //          )}
  //             // {student_info_fetch_data.map((user) => (
  //             //   <tr key={user._id}>
  //             //     <td className={style.tdstyle}>{user.room_no}</td>
  //             //     <td className={style.tdstyle}>{user.subject}</td>
  //             //     <td className={style.tdstyle}>{user.grade}</td>
  //             //     <td className={style.tdstyle}>{user.attendance}%</td>
  //             //     <td>
  //             //       <button
  //             //         className={style.btn}
  //             //         onClick={() => {
  //             //           setStudent_info_update_data(user);
  //             //           navigate("/dashboard/update-info-form");
  //             //         }}
  //             //       >
  //             //         Edit
  //             //       </button>
  //             //       <button
  //             //         className={style.btn}
  //             //         onClick={() => {
  //             //           StudentInfoDeleteRow(user._id);
  //             //         }}
  //             //       >
  //             //         Delete
  //             //       </button>
  //             //     </td>
  //             //   </tr>
  //             // ))}
  //           </tbody>
  //         </table>

  //         <div></div>
  //       </>
  //     )}
  //   </div>
  // );

  return (
    <div className={style.container}>
      {student_info_fetch_data.length === 0 &&
      !(searchRoom || searchSubject || searchGrade || searchAttendance) ? (
        // Case 1: DB hi empty hai, aur search bhi nahi kiya
        <h2 className={style.heading}>No Student Info List</h2>
      ) : (
        <>
          <h2 className={style.heading}>Student Info Lists</h2>
          <table className={style.table_tag}>
            <thead>
              <tr>
                <th className={style.thstyle}>Room No</th>
                <th className={style.thstyle}>Subject</th>
                <th className={style.thstyle}>Grade</th>
                <th className={style.thstyle}>Attendance</th>
                <th className={style.thstyle}>Action</th>
              </tr>
              <tr>
                <th>
                  <input
                    type="text"
                    placeholder="Search Room"
                    className={style.searchInput}
                    value={searchRoom}
                    onChange={(e) => setSearchRoom(e.target.value)}
                  />
                </th>
                <th>
                  <input
                    type="text"
                    placeholder="Search Subject"
                    className={style.searchInput}
                    value={searchSubject}
                    onChange={(e) => setSearchSubject(e.target.value)}
                  />
                </th>
                <th>
                  <input
                    type="text"
                    placeholder="Search Grade"
                    className={style.searchInput}
                    value={searchGrade}
                    onChange={(e) => setSearchGrade(e.target.value)}
                  />
                </th>
                <th>
                  <input
                    type="number"
                    placeholder="Search Attendance"
                    className={style.searchInput}
                    value={searchAttendance}
                    onChange={(e) => setSearchAttendance(e.target.value)}
                  />
                </th>
              </tr>
            </thead>

            <tbody>
              {student_info_fetch_data.length === 0 ? (
                // Case 2: DB me data tha, lekin search se match nahi hua
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", padding: "20px"}}>
                    No Data Found
                  </td>
                </tr>
              ) : (
                student_info_fetch_data.map((user) => (
                  <tr key={user._id}>
                    <td className={style.tdstyle}>{user.room_no}</td>
                    <td className={style.tdstyle}>{user.subject}</td>
                    <td className={style.tdstyle}>{user.grade}</td>
                    <td className={style.tdstyle}>{user.attendance}%</td>
                    <td>
                      <button
                        className={style.btn}
                        onClick={() => {
                          setStudent_info_update_data(user);
                          navigate("/dashboard/update-info-form");
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className={style.btn}
                        onClick={() => {
                          StudentInfoDeleteRow(user._id);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default InfoList;
