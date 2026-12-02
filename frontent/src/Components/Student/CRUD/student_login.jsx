// // built In
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import { useNavigate, Link } from "react-router-dom";
// import { FaEye, FaEyeSlash } from "react-icons/fa";
// import { useState } from "react";
// import { toast } from "react-toastify";

// // local
// import style from "./student_login.module.css";

// function Student_Login() {
//   const [showPassword, setShowPassword] = useState(false);
//   const navigate = useNavigate();
//   const validationSchema = Yup.object({
//     email: Yup.string()
//       .trim()
//       // .lowercase()
//       .test(
//         "no-leading-trailing-spaces",
//         "No leading or trailing spaces allowed",
//         (value) => {
//           if (!value) return true;
//           return value === value.trim();
//         }
//       )
//       .required("Email must be required")
//       .email("Invalid email address")
//       .matches(/@gmail\.com$/, "Only @gmail.com addresses are allowed"),
//     password: Yup.string()
//       .trim()
//       .required("Password must be required")
//       .min(6, "Minimum 6 characters")
//       .matches(/[0-9]/, "Must contain at least one number")
//       .matches(/[A-Z]/, "Must contain at least one uppercase letter")
//       .matches(/[a-z]/, "Must contain at least one lowercase letter"),
//   });

//   const handleFormSubmit = async (data, { resetForm, setSubmitting }) => {
//     try {
//       const login_post_data = await login_data(data);
//       if (login_post_data) {
//         resetForm();
//         setCredentials({
//           email: "",
//           password: "",
//         });
//         setTimeout(() => {
//           navigate("/home");
//         }, 500);
//       }
//     } catch (err) {
//       console.error("Runtime error:", err);
//       toast.error("Internal error. Please try again");
//       // ye toast taab chalee ga jaab na koi server or network me koi b issue ni hai
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className={style.from_tag}>
//       <h2 className={style.h2_heading}>Login</h2>
//       <Formik
//         initialValues={{
//           email: credentials?.email || "",
//           password: credentials?.password || "",
//         }}
//         validationSchema={validationSchema}
//         onSubmit={(values, action) => {
//           handleFormSubmit(values, action);
//         }}
//       >
//         {({ isSubmitting, handleSubmit, setFieldValue }) => (
//           <form onSubmit={handleSubmit}>
//             <label className={style.label_tag}>Email:</label>
//             <Field
//               name="email"
//               placeholder="Enter email"
//               className={style.input_tags}
//             ></Field>
//             <ErrorMessage
//               name="email"
//               component="p"
//               className={style.error_msg}
//             ></ErrorMessage>

//             <label className={style.label_tag}>Password:</label>
//             <div className={style.inputWrapper1}>
//               <Field
//                 name="password"
//                 placeholder="Enter password"
//                 type={showPassword ? "text" : "password"}
//                 className={style.input_tags}
//                 onChange={(e) => {
//                   let value = e.target.value;
//                   value = value.replace(/\s+/g, "");
//                   setFieldValue("password", value);
//                 }}
//               ></Field>
//               <button
//                 type="button"
//                 onClick={() => setShowPassword((prev) => !prev)}
//                 className={style.eyeButton}
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>
//             <ErrorMessage
//               name="password"
//               component="p"
//               className={style.error_msg}
//             ></ErrorMessage>

//             <button type="submit" disabled={isSubmitting} className={style.btn}>
//               {isSubmitting ? "Login..." : "Login"}
//             </button>
//             <p className={style.p_tag}>
//               Do not have an account ?{" "}
//               <Link
//                 to="/signup"
//                 onClick={() => {
//                   setCredentials({
//                     email: "",
//                     password: "",
//                   });
//                 }}
//               >
//                 SignUp
//               </Link>
//             </p>
//           </form>
//         )}
//       </Formik>
//     </div>
//   );
// }

// export default Student_Login;
