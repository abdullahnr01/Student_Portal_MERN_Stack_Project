// import './App.css'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { StudentProvider } from "./Components/Context/student_context";
import { TeacherProvider } from "./Components/Context/tecaher_context";

import AllRouters from "./Components/Main Routing/Routers";
import { BrowserRouter } from "react-router-dom";
BrowserRouter;

function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <BrowserRouter>
        <TeacherProvider>
          <StudentProvider>
            <AllRouters />
          </StudentProvider>
        </TeacherProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
