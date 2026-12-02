import axios from "axios";
import { toast } from "react-toastify";

// Set VITE_API_BASE_URL in frontent/.env when the API is hosted elsewhere.
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:9091").replace(/\/$/, "");
// ---------------- Teacher APIs ------------------------------

export const get_data = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/user/getdata`);
    return response;
  } catch (err) {
    if (err.response) {
      return err.response;
    } else {
      console.error("Runtime error:", err);
      return {
        status: 0,
        data: {
          message: "Network error: Please check your internet connection ",
        },
      };
    }
  }
};

export const post_data = async (data) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/user/signUp`,
      data
    );
    return response;
  } catch (err) {
    if (err.response) {
      return err.response;
    } else {
      console.error("Runtime error:", err);
      return {
        status: 0,
        data: {
          message: "Network error: Please check your internet connection ",
        },
      };
    }
  }
};

export const login_data = async (data) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/user/signIn`,
      data
    );

    if (response.status >= 200 && response.status < 300) {
      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
      }
      toast.success(response.data?.message);
      return { success: true, response: response };
    }
  } catch (err) {
    console.error("Get Teacher Logging error:", err);
    if (err.response) {
      toast.error(err.response.data?.message);
      return {
        success: false,
        status: err.response.status,
        response: err.response,
      };
    }

    toast.error("Network error: Please check your internet connection.");
  }
};

export const delete_data = async (data) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/user/delete`, {
      params: { userId: data },
    });
    return response;
  } catch (err) {
    if (err.response) {
      return err.response;
    } else {
      console.error("Runtime error:", err);
      return {
        status: 0,
        data: {
          message: "Network error: Please check your internet connection ",
        },
      };
    }
  }
};

export const update_data = async (data) => {
  try {
    const response = await axios.patch(
      `${API_BASE_URL}/user/update`,
      data
    );

    return response;
  } catch (err) {
    if (err.response) {
      return err.response;
    } else {
      console.error("Runtime error:", err);
      return {
        status: 0,
        data: {
          message: "Network error: Please check your internet connection ",
        },
      };
    }
  }
};

//------------------ Student APIs----------------------

export const Student_login_data = async (data) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/student/stdlogin`,
      data
    );

    if (response.status >= 200 && response.status < 300) {
      if (response.data?.token) {
        localStorage.setItem("stdtoken", response.data.token);
      }
      toast.success(response.data?.message);
      return { success: true, response: response };
    }
  } catch (err) {
    console.error("login Student error:", err);
    if (err.response) {
      toast.error(err.response.data?.message);
      return {
        success: false,
        status: err.response.status,
        response: err.response,
      };
    }

    toast.error("Network error: Please check your internet connection.");
  }
};

export const student_get_data = async (page, limit) => {
  try {
    const Teachertoken = localStorage.getItem("token");
    const response = await axios.get(
      `${API_BASE_URL}/student/getdata`,
      {
        params: { page, limit },
        headers: {
          Authorization: `Bearer ${Teachertoken}`,
        },
      }
    );
    if (response.status >= 200 && response.status < 300) {
      return { success: true, response: response };
    }
  } catch (err) {
    console.error("Get student data error:", err);
    if (err.response) {
      toast.error("Unable to fetch student data. Please try again later.");
      return {
        success: false,
        status: err.response.status,
        response: err.response,
      };
    }

    toast.error("Network error: Please check your internet connection.");
  }
};

export const student_post_data = async (data) => {
  try {
    const Teachertoken = localStorage.getItem("token");
    const response = await axios.post(
      `${API_BASE_URL}/student/signUp`,
      data,

      {
        headers: {
          Authorization: `Bearer ${Teachertoken}`,
        },
      }
    );

    toast.success(response.data?.message);
    return { success: true, response: response };
  } catch (err) {
    console.error(`Post student data error ${err}`);
    if (err.response) {
      toast.error(err.response.data?.message);
      return {
        success: false,
        status: err.response.status,
        response: err.response,
      };
    }

    toast.error("Network error: Please check your internet connection.");
  }
};

export const student_delete_data = async (data) => {
  try {
    const Teachertoken = localStorage.getItem("token");
    const response = await axios.delete(
      `${API_BASE_URL}/student/delete`,
      {
        params: { StudentId: data },
        headers: { Authorization: `Bearer ${Teachertoken}` },
      }
    );

    toast.success(response.data?.message);
    return { success: true, response: response };
  } catch (err) {
    console.error(`Delete student data error ${err}`);
    if (err.response) {
      toast.error(err.response.data?.message);
      return {
        success: false,
        status: err.response.status,
        response: err.response,
      };
    }

    toast.error("Network error: Please check your internet connection.");
    return false;
  }
};

export const student_update_data = async (data) => {
  try {
    const Teachertoken = localStorage.getItem("token");
    const response = await axios.patch(
      `${API_BASE_URL}/student/update`,
      data,
      {
        headers: {
          Authorization: `Bearer ${Teachertoken}`,
        },
      }
    );

    toast.success(response.data?.message);
    return { success: true, response: response };
  } catch (err) {
    console.error(`Update student data error ${err}`);
    if (err.response) {
      toast.error(err.response.data?.message);
      return {
        success: false,
        status: err.response.status,
        response: err.response,
      };
    }

    toast.error("Network error: Please check your internet connection.");
  }
};

export const student_email_password = async (data) => {
  try {
    const Teachertoken = localStorage.getItem("token");
    const response = await axios.post(
      `${API_BASE_URL}/student/send-email`,
      data,
      {
        headers: {
          Authorization: `Bearer ${Teachertoken}`,
        },
      }
    );
    toast.success(response.data.message);
    return { success: true, response: response };
  } catch (err) {
    console.error(`send student email error ${err}`);
    if (err.response) {
      toast.error(err.response.data?.message);
      return {
        success: false,
        status: err.response.status,
        response: err.response,
      };
    }

    toast.error("Network error: Please check your internet connection.");
  }
};

// ----------------Student Info APIs------------------

export const student_info_get_data = async (filter_data) => {
  try {
    const Studenttoken = localStorage.getItem("stdtoken");
    const response = await axios.get(
      `${API_BASE_URL}/studentInfo/getcourse`,

      {
        params: filter_data,
        headers: {
          Authorization: `Bearer ${Studenttoken}`,
        },
      }
    );
    if (response.status >= 200 && response.status < 300) {
      return { success: true, response: response };
    }
  } catch (err) {
    console.error("Get student data error:", err);
    if (err.response) {
      toast.error(err.response.data?.message);
      return {
        success: false,
        status: err.response.status,
        response: err.response,
      };
    }

    toast.error("Network error: Please check your internet connection.");
  }
};

export const student_info_post_data = async (data) => {
  try {
    const Studenttoken = localStorage.getItem("stdtoken");
    const response = await axios.post(
      `${API_BASE_URL}/studentInfo/postcourse`,
      data,

      {
        headers: {
          Authorization: `Bearer ${Studenttoken}`,
        },
      }
    );

    toast.success(response.data?.message);
    return { success: true, response: response };
  } catch (err) {
    console.error(`Post student data error ${err}`);
    if (err.response) {
      toast.error(err.response.data?.message);
      return {
        success: false,
        status: err.response.status,
        response: err.response,
      };
    }

    toast.error("Network error: Please check your internet connection.");
  }
};

export const student_info_delete_data = async (data) => {
  try {
    const Studenttoken = localStorage.getItem("stdtoken");
    const response = await axios.delete(
      `${API_BASE_URL}/studentInfo/deletecourse`,
      {
        params: { StudentInfo_Id: data },
        headers: { Authorization: `Bearer ${Studenttoken}` },
      }
    );

    toast.success(response.data?.message);
    return { success: true, response: response };
  } catch (err) {
    console.error(`Delete student data error ${err}`);
    if (err.response) {
      toast.error(err.response.data?.message);
      return {
        success: false,
        status: err.response.status,
        response: err.response,
      };
    }

    toast.error("Network error: Please check your internet connection.");
    return false;
  }
};

export const Student_Info_Update_Data = async (data) => {
  try {
    const Studenttoken = localStorage.getItem("stdtoken");
    const response = await axios.patch(
      `${API_BASE_URL}/studentInfo/patchcourse`,
      data,
      {
        headers: {
          Authorization: `Bearer ${Studenttoken}`,
        },
      }
    );

    toast.success(response.data?.message);
    return { success: true, response: response };
  } catch (err) {
    console.error(`Update student data error ${err}`);
    if (err.response) {
      toast.error(err.response.data?.message);
      return {
        success: false,
        status: err.response.status,
        response: err.response,
      };
    }

    toast.error("Network error: Please check your internet connection.");
  }
};

// export const student_info_email_password = async (data) => {
//   try {
//     const Teachertoken = localStorage.getItem("token");
//     const response = await axios.post(
//       "http://localhost:9090/student/send-email",
//       data,
//       {
//         headers: {
//           Authorization: `Bearer ${Teachertoken}`,
//         },
//       }
//     );
//     toast.success(response.data.message);
//     return { success: true, response: response };
//   } catch (err) {
//     console.error(`send student email error ${err}`);
//     if (err.response) {
//       toast.error(err.response.data?.message);
//       return {
//         success: false,
//         status: err.response.status,
//         response: err.response,
//       };
//     }

//     toast.error("Network error: Please check your internet connection.");
//   }
// };
