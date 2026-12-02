//  built In
import { useContext, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// local
import SignUp from "../Teacher/CRUD/SignUp";
import Login from "../Teacher/CRUD/login";
import Database from "../Teacher/List/database";
import Update from "../Teacher/CRUD/update";
import Navbar from "../Shared/Navbar/Navbar";
import Student_List from "../Student/List/student_list";
import ProtectedRoute from "../Protected_Route/route";
import Student_SignUp from "../Student/CRUD/student_signUp";
import MainHome from "../Teacher/Home/home";
import Student_Update from "../Student/CRUD/student_update";
//
import { get_data, delete_data } from "../../API Layer/api";
import { TeacherContext } from "../Context/tecaher_context";
import { StudentContext } from "../Context/student_context";
import Dashboard from "../Student/Dashboard/Dashboard";
import InfoList from "../Student/InfoCRUD/info_list";
import InfoForm from "../Student/InfoCRUD/info_form";
import InfoUpdateForm from "../Student/InfoCRUD/info_update_form";
//
function AllRouters() {
  // Function
  // const Teacher_data_fetching = async () => {
  //   const response = await get_data();
  //   const data = response.data;
  //   setTeacher_fetch_data(data);
  // };

 

  return (
    <>
      {/* Routes */}
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/database" element={<Database />} />
        <Route path="/update" element={<Update />} />

        {/* Teacher Routes */}
        <Route
          path="/home"
          element={
            <ProtectedRoute role="teacher">
              <MainHome />
            </ProtectedRoute>
          }
        >
          <Route path="create-student" element={<Student_SignUp />} />
          <Route path="update-student" element={<Student_Update />} />
          <Route path="student-lists" element={<Student_List />} />
        </Route>

        {/* Students Info Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="student">
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route path="info-form" element={<InfoForm />} />
          <Route path="info-lists" element={<InfoList />} />
          <Route path="update-info-form" element={<InfoUpdateForm />} />
        </Route>
      </Routes>
    </>
  );
}

export default AllRouters;
