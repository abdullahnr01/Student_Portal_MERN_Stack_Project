import React, { createContext, useState, useEffect } from "react";
import {
  student_get_data,
  student_delete_data,
  student_info_get_data,
  student_info_delete_data,
} from "../../API Layer/api";
import { useNavigate } from "react-router-dom";
export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  // Navigation

  const navigate = useNavigate();

  // States
  const [student_delete_total_length, setStudent_delete_total_length] =
    useState(false);
  const [student_fetch_data, setStudent_fetch_data] = useState([]);
  const [edit_student_data, setEdit_student_data] = useState("");
  const [student_info_fetch_data, setStudent_info_fetch_data] = useState([]);
  const [student_info_update_data, setStudent_info_update_data] = useState("");

  // functions
  const Student_data_fetching = async () => {
    const { success, response } = await student_get_data();
    if (response.status === 401) {
      navigate("/login");
      return;
    }
    if (success) {
      setStudent_fetch_data(response.data.students);
    }
  };

  const StudentDeleteRow = async (data) => {
    const { success, status } = await student_delete_data(data);

    if (status === 401) {
      navigate("/login");
      return;
    }
    if (success) {
      Student_data_fetching();
      setStudent_delete_total_length((value) => !value);
    }
  };

  const StudentInfoFetching = async () => {
    const { success, response } = await student_info_get_data();
    if (response.status === 401) {
      navigate("/login");
      return;
    }
    if (success) {
      setStudent_info_fetch_data(response.data);
    }
  };

  const StudentInfoDeleteRow = async (data) => {
    const { success, status } = await student_info_delete_data(data);

    if (status === 401) {
      navigate("/login");
      return;
    }
    if (success) {
      StudentInfoFetching();
      // setStudent_delete_total_length((value) => !value);
    }
  };

  return (
    <StudentContext.Provider
      value={{
        student_fetch_data,
        setStudent_fetch_data,
        student_delete_total_length,
        setStudent_delete_total_length,
        edit_student_data,
        setEdit_student_data,

        // Student Info
        student_info_fetch_data,
        setStudent_info_fetch_data,
        student_info_update_data,
        setStudent_info_update_data,
        // Functoin Students
        StudentDeleteRow,
        Student_data_fetching,
        // function Student Info
        StudentInfoFetching,
        StudentInfoDeleteRow,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};
