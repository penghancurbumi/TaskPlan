import { Routes, Route, Navigate, useLocation } from "react-router-dom";

{/*Auth*/}
import Login from "./features/auth/pages/login";
import Register from "./features/auth/pages/register";
import ForgotPassword from "./features/auth/pages/forgotPassword";
import ResetPassword from "./features/auth/pages/resetPassword";
import SuccessPage from "./components/success/successPage";

{/*Layouts*/}
import DashboardLayout from "./components/layouts/dashboardLayout";
import MyTaskLayout from "./components/layouts/taskLayout"
import ProfileLayout from "./components/layouts/profileLayout";
import ProjectLayout from "./components/layouts/projectLayout";

{/*Pages*/}
import Dashboard from "./features/dashboard/dashboard"
import Analytics from "./features/dashboard/pages/analytics/analytics";
import Setting from "./features/dashboard/pages/setting/Setting";
import Calendar from "./features/dashboard/pages/calender/calendar";

{/*Profile*/}
import Profile from "./features/dashboard/pages/profile/profile";
import Edit from "./features/dashboard/pages/profile/edit";

{/*task*/}
import Board from "./features/dashboard/pages/task/taskBoard";
import List from "./features/dashboard/pages/task/TaskList";
import TimeLine from "./features/dashboard/pages/task/taskTimeLine";
import DueTask from "./features/dashboard/pages/task/taskDuetask";
import VerifyToken from "./features/auth/pages/verifyToken";

{/*project*/}
import ProjectAll from "./features/dashboard/pages/project/projectAll";
import ProjectList from "./features/dashboard/pages/project/projectList"


function App() {
  const location = useLocation();

  return (

      <Routes location={location} key={location.pathname}>

         {/*login / register*/}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-token" element={<VerifyToken />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/success-register" element={<SuccessPage title="Register Succesful" message="Account created! Please login to continue." />} />
        <Route path="/success-reset" element={<SuccessPage title="Password Reset" message=" You can now use your new password to login." buttonText="Login" />} />

        {/*Dashboard*/}
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
        
          {/*Task*/}
          <Route path="mytask" element={<MyTaskLayout />}>
            <Route index element={<Navigate to="board" replace/>}/>
              <Route path="board" element={<Board />} />
              <Route path="list" element={<List />} />
              <Route path="timeline" element={<TimeLine />} />
              <Route path="duetask" element={<DueTask />} />
          </Route>

          <Route path="analytics" element={<Analytics />} />

          {/*Project*/}
          <Route path="project" element={<ProjectLayout/>}>     
                <Route index element={<ProjectList/>}/>
                <Route path="all" element={<ProjectList/>}/>
                <Route path="active" element={<ProjectList status="active"/>}/>
                <Route path="inactive" element={<ProjectList status="inactive"/>}/>
                <Route path="archived" element={<ProjectList status="archived"/>}/>
                <Route index element={<Navigate to="all" replace/>}/>
          </Route>

          <Route path="calendar" element={<Calendar />} />
          <Route path="setting" element={<Setting />} />
          <Route path="profile" element={<ProfileLayout />}>
            <Route index element={<Profile />} />
            <Route path="edit" element={<Edit />} />
          </Route>
      </Route>
    </Routes>
  );
}

export default App;
