import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Signin from './Pages/Signin/Signin'
import Signup from './Pages/Signup/Signup'
import AdminDashboard from './Pages/Admin/AdminDashboard'
import Employees from './Pages/Admin/Employees';
import CreateProject from './Pages/Admin/CreateProject'
import AssignRole from './Pages/Admin/AssignRole';
import AssignSalary from './Pages/Admin/AssignSalary';
import EmployeeDashBoard from './Pages/Employee/EmployeeDashBoard';
import Time from './Pages/Employee/Time';
import Project from './Pages/Employee/Project';
import Team from './Pages/Employee/Team';
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/Admin/Dashboard" element={<AdminDashboard />} />
        <Route path="/Admin/EmployeeData" element={<Employees/>}/>
        <Route path="/Admin/Project" element={<CreateProject/>}/>
        <Route path="/Admin/AssignRole" element={<AssignRole/>}/>
        <Route path="/Admin/AssignSalary" element={<AssignSalary/>}/>
         <Route path="/Employee" element={<EmployeeDashBoard/>}/>
        <Route path="/Employee/Punch" element={<Time/>}/>
        <Route path="/Employee/Projects" element={<Project/>}/>
        <Route path="/Employee/Team" element={<Team/>}/>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
