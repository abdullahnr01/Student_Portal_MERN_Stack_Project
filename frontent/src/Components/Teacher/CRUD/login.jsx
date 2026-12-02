// built In
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState, useContext } from "react";
// local
import { TeacherContext } from "../../Context/tecaher_context";
import style from "./login.module.css";
import { login_data, Student_login_data } from "../../../API Layer/api";

//
function Login() {
  // Global States
  const { credentials, setCredentials } = useContext(TeacherContext);

  // Local States
  const [showPassword, setShowPassword] = useState(false);

  // Other
  const navigate = useNavigate();
  const validationSchema = Yup.object({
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
    role: Yup.string().required("Please select a role"),
  });

  // functions
  const handleLoginSubmit = async (data, { resetForm, setSubmitting }) => {
    try {
      console.log(data.role);
      if (data.role === "teacher") {
        const { success, response } = await login_data(data);
        if (success) {
          resetForm();
          setCredentials({
            email: "",
            password: "",
          });
          setTimeout(() => {
            navigate("/home");
          }, 500);
        }
      } else if (data.role === "student") {
        const { success, response } = await Student_login_data(data);
        if (success) {
          resetForm();
          setTimeout(() => {
            navigate("/dashboard");
          }, 500);
        }
      }
    } catch (err) {
      console.error("Runtime error:", err);
      toast.error(err.response.data?.message);
      // ye toast taab chalee ga jaab na koi server or network me koi b issue ni hai
    } finally {
      setTimeout(() => {
        setSubmitting(false);
      }, 500); // 500ms ke baad button enable hoga
    }
  };

  return (
    <>
      <div className={style.from_tag}>
        <h2 className={style.h2_heading}>Login</h2>
        <Formik
          initialValues={{
            email: credentials?.email || "",
            password: credentials?.password || "",
            role: "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values, action) => {
            handleLoginSubmit(values, action);
          }}
        >
          {({ isSubmitting, handleSubmit, setFieldValue }) => (
            <form onSubmit={handleSubmit}>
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

              <label className={style.label_tag}>Role:</label>
              <div className={style.role_bg}>
                <div className={style.roleWrapper}>
                  <label className={style.roleLabel}>
                    <Field type="radio" name="role" value="teacher" />
                    <span>Teacher</span>
                  </label>
                  <label className={style.roleLabel}>
                    <Field type="radio" name="role" value="student" />
                    <span>Student</span>
                  </label>
                </div>
              </div>

              <ErrorMessage
                name="role"
                component="p"
                className={style.error_msg}
              ></ErrorMessage>

              <button
                type="submit"
                disabled={isSubmitting}
                className={style.btn}
              >
                {isSubmitting ? "Login..." : "Login"}
              </button>
              <p className={style.p_tag}>
                Do not have an account ?{" "}
                <Link
                  to="/signup"
                  onClick={() => {
                    setCredentials({
                      email: "",
                      password: "",
                    });
                  }}
                >
                  SignUp
                </Link>
              </p>
            </form>
          )}
        </Formik>
      </div>
    </>
  );
}

export default Login;

//        <form
//         className={style.form_container}
//         // onSubmit={handleSubmit}
//         // ref={formRef}
//       >
//         <h2 className={style.h2_heading}>Login Form</h2>
//         <label className={style.label_tag}>Email</label>
//         <input
//           type="email"
//           placeholder="Enter Email"
//           className={style.input_tags}
//         //   ref={Email}
//         />
//         <label className={style.label_tag}>Password</label>
//         <input
//           type="password"
//           placeholder="Enter Password"
//           className={style.input_tags}
//         //   ref={Password}
//         />
//         {/* <p className={style.p_tag}>{response.message}</p> */}
//         <button className={style.btn} type="submit">
//           Login In
//         </button>

//       </form>
