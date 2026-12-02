import style from "./update.module.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { update_data, get_data } from "../../../API Layer/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import { useContext } from "react";
import { TeacherContext } from "../../Context/tecaher_context";
function Update() {
  // Global
  const { setTeacher_fetch_data, teacher_edit_row, setTeacher_edit_row } =
    useContext(TeacherContext);
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setshowPassword2] = useState(false);

  const navigate = useNavigate();

  const DynamicIntialValues = {
    firstname: teacher_edit_row?.firstname || "",
    lastname: teacher_edit_row?.lastname || "",
    email: teacher_edit_row?.email || "",
    password: teacher_edit_row?.password || "",
    confirmpassword: teacher_edit_row?.password || "",
  };

  const validationSchema = Yup.object({
    firstname: Yup.string()
      .required("First name must be required")
      .min(3, "Must be at least 3 characters"),

    lastname: Yup.string()
      .required("Last name must be required")
      .min(3, "Must be at least 3 characters"),
    email: Yup.string()
      // .required("Email must be required")
      // .email("Invalid email address")
      .matches(/@gmail.com$/, "Only @gmail.com addresses are allowed"),
    password: Yup.string()
      .required("Password must be required")
      .min(6, "Minimum 6 characters")
      .matches(/[0-9]/, "Must contain at least one number")
      .matches(/[A-Z]/, "Must contain at least one uppercase letter")
      .matches(/[a-z]/, "Must contain at least one lowercase letter"),

    confirmpassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Password do not match")
      .required("Confirm password is required"),
  });

  const hanleUpdateSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      if (!teacher_edit_row) {
        toast.error("No record selected for update");
        return;
      }
      const payload = { ...values, _id: teacher_edit_row._id };

      const res_update_data = await update_data(payload);
      if (res_update_data.status >= 200 && res_update_data.status < 300) {
        toast.success(res_update_data.data.message);
        setTeacher_edit_row(null);
        resetForm();
        navigate("/database");
      } else if (res_update_data.status === 0) {
        toast.error(res_update_data.data.message);
      } else {
        toast.error(res_update_data.data.message);
      }
      const res_get = await get_data();
      const update_Fetch_data = res_get.data;
      setTeacher_fetch_data(update_Fetch_data);
    } catch (err) {
      console.error("Runtime error:", err);
      toast.error("Internal error. Please try again");
      // ye toast taab chalee ga jaab na koi server or network me koi b issue ni hai
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={style.from_tag}>
      <h2 className={style.h2_heading}>Update Data</h2>
      <Formik
        initialValues={DynamicIntialValues}
        validationSchema={validationSchema}
        onSubmit={(values, action) => {
          hanleUpdateSubmit(values, action);
        }}
        enableReinitialize={true}
      >
        {({ isSubmitting, handleSubmit, setFieldValue }) => (
          <form onSubmit={handleSubmit}>
            <label className={style.label_tag}>First Name (Optional):</label>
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
              onBlur={(e) => {
                const trimmed = e.target.value.trim();
                setFieldValue("firstname", trimmed);
              }}
            ></Field>
            <ErrorMessage
              name="firstname"
              component="p"
              className={style.error_msg}
            ></ErrorMessage>

            <label className={style.label_tag}>Last Name (Optional):</label>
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
              onBlur={(e) => {
                const trimmed = e.target.value.trim();
                setFieldValue("lastname", trimmed);
              }}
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
              className={`${style.input_tags} ${style.disabled_field}`}
              readOnly
            ></Field>
            <ErrorMessage
              name="email"
              component="p"
              className={style.error_msg}
            ></ErrorMessage>

            <label className={style.label_tag}>Password (Optional):</label>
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

            <button type="submit" disabled={isSubmitting} className={style.btn}>
              {isSubmitting ? "Updating..." : "Update"}
            </button>
          </form>
        )}
      </Formik>
    </div>
  );
}
export default Update;
