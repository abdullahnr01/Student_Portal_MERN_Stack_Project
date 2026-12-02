import style from "./SignUp.module.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { post_data, get_data } from "../../../API Layer/api";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import { useContext } from "react";
import { TeacherContext } from "../../Context/tecaher_context";
//
function SignUp() {
  const { setTeacher_fetch_data, setCredentials } = useContext(TeacherContext);

  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setshowPassword2] = useState(false);

  const navigate = useNavigate();
  // const nameRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;

  const validationSchema = Yup.object({
    firstname: Yup.string()
      .trim()
      .required("First name must be required")
      .min(3, "Must be at least 3 characters")
      .matches(/^[A-Za-z]+( [A-Za-z]+)*$/, "Only alphabets allowed"),
    lastname: Yup.string()
      .trim()
      .required("Last name must be required")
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
    password: Yup.string()
      .trim()
      .required("Password must be required")
      .min(6, "Minimum 6 characters")
      .matches(/[0-9]/, "Must contain at least one number")
      .matches(/[A-Z]/, "Must contain at least one uppercase letter")
      .matches(/[a-z]/, "Must contain at least one lowercase letter"),

    confirmpassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Password do not match")
      .required("Confirm password is required"),
  });

  const handleFormSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      const res_post_data = await post_data(values);

      if (res_post_data.status >= 200 && res_post_data.status < 300) {
        toast.success(res_post_data.data.message, { autoClose: 1000 });
        resetForm();
        navigate("/login");
      } else if (res_post_data.status === 0) {
        toast.error(res_post_data.data.message);
      } else {
        toast.error(res_post_data.data.message);
      }
      // Get data after submittion
      const res_get = await get_data();
      const submit_Fetch_data = res_get.data;
      setTeacher_fetch_data(submit_Fetch_data);

      // catch handling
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
      <div className={style.from_tag}>
        <h2 className={style.h2_heading}>Sign Up</h2>
        <Formik
          initialValues={{
            firstname: "",
            lastname: "",
            email: "",
            password: "",
            confirmpassword: "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values, action) => {
            setCredentials({
              email: values.email,
              password: values.password,
            });

            handleFormSubmit(values, action);
          }}
        >
          {({ isSubmitting, handleSubmit, setFieldValue }) => (
            <form onSubmit={handleSubmit}>
              <label className={style.label_tag}>First Name:</label>
              <Field
                name="firstname"
                placeholder="Enter first name"
                className={style.input_tags}
                onChange={(e) => {
                  let value = e.target.value;
                  if (value === " ") return;
                  value = value.replace(/\s{2,}/g, " ");
                  setFieldValue("firstname", value);
                }}
                // onBlur={(e) => {
                //   const trimmed = e.target.value.trim();
                //   setFieldValue("firstname", trimmed);
                // }}
              ></Field>
              <ErrorMessage
                name="firstname"
                component="p"
                className={style.error_msg}
              ></ErrorMessage>

              <label className={style.label_tag}>Last Name:</label>
              <Field
                name="lastname"
                placeholder="Enter last name"
                className={style.input_tags}
                onChange={(e) => {
                  let value = e.target.value;
                  if (value === " ") return;
                  value = value.replace(/\s{2,}/g, " ");
                  setFieldValue("lastname", value);
                }}
                // onBlur={(e) => {
                //   const trimmed = e.target.value.trim();
                //   setFieldValue("lastname", trimmed);
                // }}
              ></Field>
              <ErrorMessage
                name="lastname"
                component="p"
                className={style.error_msg}
              ></ErrorMessage>

              <label className={style.label_tag}>Email:</label>
              <Field
                name="email"
                placeholder="Enter email"
                className={style.input_tags}
                // onBlur={(e) => {
                //   const trimmed = e.target.value.trim();
                //   setFieldValue("email", trimmed);
                // }}
              ></Field>
              <ErrorMessage
                name="email"
                component="p"
                className={style.error_msg}
              ></ErrorMessage>

              <label className={style.label_tag}>Password:</label>
              <div className={style.inputWrapper1}>
                <Field
                  name="password"
                  placeholder="Enter password"
                  type={showPassword ? "text" : "password"}
                  className={style.input_tags}
                  onChange={(e) => {
                    let value = e.target.value;
                    value = value.replace(/\s+/g, "");
                    setFieldValue("password", value);
                  }}
                ></Field>
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className={style.eyeButton}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              <ErrorMessage
                name="password"
                component="p"
                className={style.error_msg}
              ></ErrorMessage>

              <label className={style.label_tag}>Confirm Password:</label>
              <div className={style.inputWrapper1}>
                <Field
                  name="confirmpassword"
                  placeholder="Enter Confirm password"
                  type={showPassword2 ? "text" : "password"}
                  className={style.input_tags}
                  onChange={(e) => {
                    let value = e.target.value;
                    value = value.replace(/\s+/g, "");
                    setFieldValue("confirmpassword", value);
                  }}
                ></Field>
                <button
                  type="button"
                  onClick={() => setshowPassword2((prev) => !prev)}
                  className={style.eyeButton}
                >
                  {showPassword2 ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              <ErrorMessage
                name="confirmpassword"
                component="p"
                className={style.error_msg}
              ></ErrorMessage>

              <button
                type="submit"
                disabled={isSubmitting}
                className={style.btn}
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </form>
          )}
        </Formik>
        <p className={style.p_tag}>
          Already have an account ? <Link to="/login">Login</Link>
        </p>
      </div>
    </>
  );
}

export default SignUp;

// <form
//   action=""
//   className={style.from_tag}
//   // onSubmit={handleSubmit}
//   // ref={formRef}
// >
//   <h2 className={style.h2_heading}>Sign Up Form</h2>
//   <label htmlFor="" className={style.label_tag}>
//     First Name:
//   </label>
//   <input
//     type="text"
//     className={style.input_tags}
//     placeholder="Enter First Name"
//     //   ref={firstname}
//   />
//   <label htmlFor="" className={style.label_tag}>
//     Last Name:
//   </label>
//   <input
//     type="text"
//     className={style.input_tags}
//     placeholder="Enter Last Name"
//     //   ref={lastname}
//   />
//   <label className={style.label_tag}>Email</label>
//   <input
//     type="email"
//     placeholder="Enter Email"
//     className={style.input_tags}
//     //   ref={Email}
//   />

//   <label className={style.label_tag}>Password</label>
//   <input
//     type="password"
//     placeholder="Enter Password"
//     className={style.input_tags}
//     //   ref={Password}
//   />
//   <p className={style.p_tag}>{response.message}</p>
//   <button className={style.btn} type="submit">
//     Sign Up
//   </button>
// </form>
