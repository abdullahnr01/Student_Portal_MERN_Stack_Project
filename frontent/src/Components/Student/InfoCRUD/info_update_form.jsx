// Built In

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { useContext } from "react";

// local
import styles from "./info_update_form.module.css";
import { Student_Info_Update_Data } from "../../../API Layer/api";
import { StudentContext } from "../../Context/student_context";

const InfoUpdateForm = () => {
  const { student_info_update_data , setStudent_info_update_data , StudentInfoFetching } = useContext(StudentContext);
  const validationSchema = Yup.object({
    room_no: Yup.string()
      .trim()
      .required("Room number is required")
      .matches(/^[0-9]+$/, "Only numeric values allowed")
      .max(4, "Cannot exceed 4 digits"),

    subject: Yup.string()
      .trim()
      .required("Subject is required")
      .min(3, "Must be at least 3 characters")
      .matches(/^[A-Za-z ]+$/, "Only alphabets are allowed")
      .max(50, "Cannot exceed 50 characters"),

    grade: Yup.string()
      .trim()
      .required("Grade field is required")
      .oneOf(["A", "B", "C", "D", "E", "F", "A+"], "Invalid grade"),

    attendance: Yup.string()
      .trim()
      .required("Attendance is required")
      .matches(/^\d{1,3}$/, "Must be 1 to 3 digits")
      .test("range", "Attendance must be between 1 to 100%", (value) => {
        const number = Number(value);
        return number >= 1 && number <= 100;
      }),
  });

  const update_infoForm = async (values, { resetForm, setSubmitting }) => {
    try {
      const res_update_data = await Student_Info_Update_Data({
        ...values,
        _id: student_info_update_data._id,
      });
      const { success, status } = res_update_data;

      if (status === 401) {
        navigate("/login");
        return;
      }

      if (success) {
        resetForm();
        setStudent_info_update_data("");
        StudentInfoFetching();
      }
    } catch (err) {
      console.error("Runtime error:", err);
      toast.error("Internal error. Please try again");
      // ye toast taab chalee ga jaab na koi server or network me koi b issue ni hai
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className={styles.formWrapper}>
        <h2 className={styles.h2_tag}>Update Student Info Form</h2>
        <Formik
          initialValues={{
            // roll_no: "",

            room_no: student_info_update_data?.room_no || "",
            subject: student_info_update_data?.subject || "",
            grade: student_info_update_data?.grade || "",
            attendance: student_info_update_data?.attendance || "",
          }}
          enableReinitialize={true}
          validationSchema={validationSchema}
          onSubmit={(values, action) => {
            update_infoForm(values, action);
          }}
        >
          {({ isSubmitting, handleSubmit, setFieldValue }) => (
            <form onSubmit={handleSubmit}>
              {/* <label className={styles.label}>Roll No:</label>
              <Field
                name="roll_no"
                placeholder="Enter Roll No"
                className={styles.input}
              />
              <ErrorMessage
                name="roll_no"
                component="p"
                className={styles.error_msg}
              /> */}

              <label className={styles.label}>Room No:</label>
              <Field
                name="room_no"
                placeholder="Enter Room No"
                className={styles.input}
              />
              <ErrorMessage
                name="room_no"
                component="p"
                className={styles.error_msg}
              />

              <label className={styles.label}>Subject:</label>
              <Field
                name="subject"
                placeholder="Enter Subject"
                className={styles.input}
                onChange={(e) => {
                  let value = e.target.value;
                  value = value.replace(/\s{2,}/g, " "); // double space remove
                  setFieldValue("subject", value);
                }}
              />
              <ErrorMessage
                name="subject"
                component="p"
                className={styles.error_msg}
              />

              <label className={styles.label}>Grade:</label>
              <Field name="grade" as="select" className={styles.grade}>
                <option value="">Select Grade</option>
                <option value="A+">A+</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
                <option value="E">E</option>
                <option value="F">F</option>
              </Field>
              <ErrorMessage
                name="grade"
                component="p"
                className={styles.error_msg}
              />

              <label className={styles.label}>Attendance(%):</label>
              <Field
                name="attendance"
                type="number"
                placeholder="Enter Attendance"
                className={styles.input}
                min="1"
                max="100"
              />
              <ErrorMessage
                name="attendance"
                component="p"
                className={styles.error_msg}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className={styles.button}
              >
                {isSubmitting ? "Updating..." : "Update"}
              </button>
            </form>
          )}
        </Formik>
      </div>
    </>
  );
};

export default InfoUpdateForm;
