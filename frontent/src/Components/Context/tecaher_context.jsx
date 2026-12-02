import React, { createContext, useState, useEffect } from "react";
import {get_data , delete_data} from "../../API Layer/api"
export const TeacherContext = createContext();

export const TeacherProvider = ({ children }) => {
  const [teacher_fetch_data, setTeacher_fetch_data] = useState([]);
  const [teacher_edit_row, setTeacher_edit_row] = useState(null);
  const [teacher_delete_row, setTeacher_delete_row] = useState();
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });



  const Teacher_data_fetching = async () => {
    const response = await get_data();
    const data = response.data;
    setTeacher_fetch_data(data);
  };

   const Teacher_Delete_Row = async (data) => {
    const response = await delete_data(data);
    Teacher_data_fetching();
  };


  return (
    <TeacherContext.Provider
      value={{
        teacher_fetch_data,
        setTeacher_fetch_data,
        teacher_edit_row,
        setTeacher_edit_row,
        credentials,
        setCredentials,
        // functions
        Teacher_data_fetching,
        Teacher_Delete_Row
      }}
    >
      {children}
    </TeacherContext.Provider>
  );
};
