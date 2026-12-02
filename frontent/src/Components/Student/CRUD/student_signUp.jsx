// built In
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState, useContext } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
// local
import styles from "./student_signUp.module.css";
import { StudentContext } from "../../Context/student_context";
import {student_post_data} from "../../../API Layer/api"
function Student_SignUp() {
  // const [showPassword, setShowPassword] = useState(false);
  // const [showPassword2, setshowPassword2] = useState(false);

  // Global States
  const { Student_data_fetching } = useContext(StudentContext);

  const navigate = useNavigate();
  const validationSchema = Yup.object({
    name: Yup.string()
      .trim()
      .required("Name must be required")
      .min(3, "Must be at least 3 characters")
      .matches(/^[A-Za-z]+( [A-Za-z]+)*$/, "Only alphabets allowed"),
    email: Yup.string()
    .trim()
      .test(
        "no-leading-trailing-spaces",
        "No leading or trailing spaces allowed",
        (value) => {
          if (!value) return true;
          return value === value.trim();
        }
      )
      .required("Email must be required")
      .email("Invalid email address")
      .matches(/@gmail\.com$/, "Only @gmail.com addresses are allowed"),
    degree: Yup.string()
      .trim()
      .required("Degree Field must be required")
      .min(3, "Must be at least 3 characters"),
    date_of_birth: Yup.date()
      .required("Date of Birth is required")
      .min(new Date(1900, 0, 1), "Date cannot be before Jan 1, 1900")
      .max(new Date(), "Date cannot be in the future"),
  });

  const SubmitStudentForm = async (values, { resetForm, setSubmitting }) => {
    try {
      const res_post_data = await student_post_data(values);
      const { success, status } = res_post_data;

      if (status === 401) {
        navigate("/login");
        return;
      }
      if (success) {
        resetForm();
        Student_data_fetching();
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
        <h2 className={styles.h2_tag}>Student Sign Up</h2>
        <Formik
          initialValues={{
            name: "",
            email: "",
            degree: "",
            date_of_birth: "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values, action) => {
            SubmitStudentForm(values, action);
          }}
        >
          {({ isSubmitting, handleSubmit, setFieldValue }) => (
            <form onSubmit={handleSubmit}>
              <label className={styles.label}>Name:</label>
              <Field
                name="name"
                placeholder="Enter name"
                className={styles.input}
                onChange={(e) => {
                  let value = e.target.value;
                  if (value === " ") return;
                  value = value.replace(/\s{2,}/g, " ");
                  setFieldValue("name", value);
                }}
              ></Field>
              <ErrorMessage
                name="name"
                component="p"
                className={styles.error_msg}
              ></ErrorMessage>
              <label className={styles.label}>Email:</label>
              <Field
                name="email"
                placeholder="Enter email"
                className={`${styles.input}`}
              ></Field>
              <ErrorMessage
                name="email"
                component="p"
                className={styles.error_msg}
              ></ErrorMessage>
              <label className={styles.label}>Degree:</label>
              <Field
                name="degree"
                placeholder="Enter Degree"
                className={styles.input}
                onChange={(e) => {
                  let value = e.target.value;
                  if (value === " ") return;
                  value = value.replace(/\s{2,}/g, " ");
                  setFieldValue("degree", value);
                }}
              ></Field>
              <ErrorMessage
                name="degree"
                component="p"
                className={styles.error_msg}
              ></ErrorMessage>
              <label className={styles.label}>Date of Birth:</label>
              <Field
                name="date_of_birth"
                type="date"
                placeholder="Select date"
                className={styles.input}
              ></Field>
              <ErrorMessage
                name="date_of_birth"
                component="p"
                className={styles.error_msg}
              ></ErrorMessage>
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

export default Student_SignUp;
