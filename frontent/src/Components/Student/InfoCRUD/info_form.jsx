// Build In

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

// Local
import styles from "./info_form.module.css";
import { student_info_post_data } from "../../../API Layer/api";
import { useContext } from "react";
import { StudentContext } from "../../Context/student_context";
//
function InfoForm() {
  const { StudentInfoFetching } = useContext(StudentContext);

  const navigate = useNavigate();

  const validationSchema = Yup.object({


    room_no: Yup.string()
      .trim()
      .required("Room number is required")
      .matches(/^\d+$/, "Only numbers are allowed")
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
      .matches(/^\d+$/, "Only numbers are allowed")
      .max(3, "Attendance must not exceed 3 digits")
      .test("range", "Attendance must be between 1 to 100%", (value) => {
        if (!value) return false;
        const number = Number(value);
        return number >= 0 && number <= 100;
      }),
  });

  const Submit_infoForm = async (values, { resetForm, setSubmitting }) => {
    try {
      const res_post_data = await student_info_post_data(values);
      const { success, status } = res_post_data;

      if (status === 401) {
        navigate("/login");
        return;
      }
      if (success) {
        resetForm();
        StudentInfoFetching();
      }
    } catch (err) {
      console.error("Runtime error:", err);
      toast.error("Internal error. Please try again submit");
      // ye toast taab chalee ga jaab na koi server or network me koi b issue ni hai
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className={styles.formWrapper}>
        <h2 className={styles.h2_tag}>Student Info Form</h2>
        <Formik
          initialValues={{
            // roll_no: "",
            room_no: "",
            subject: "",
            grade: "",
            attendance: "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values, action) => {
            Submit_infoForm(values, action);
          }}
        >
          {({ isSubmitting, handleSubmit, setFieldValue }) => (
            <form onSubmit={handleSubmit}>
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
                  value = value.replace(/\s{2,}/g, " "); 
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
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </form>
          )}
        </Formik>
      </div>
    </>
  );
}

export default InfoForm;
