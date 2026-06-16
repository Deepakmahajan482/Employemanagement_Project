import React, { useState, useEffect } from 'react';
import { toast, Toaster } from 'react-hot-toast';
import HeaderSign from '../../Components/Header/headerSign';
import Footer from '../../Components/Footer/footer';
import SideBar from './SideBar';
import './AdminDashboard.css';
import './Employees.css';
import Button from '../../Components/Button/button';
import './giveApproval.css'
const Employees = () => {
  const [Emp, setEmp] = useState([]);
  const [showApproval, setShowApproval] = useState(false);
  const[Emplo,setEmplo]=useState([]);

  useEffect(() => {
    write();
    pendingEmployee()
  }, []);

  async function addingInDB(id,flag){
    const response=await fetch('http://localhost:3000/admin/giveApproval',{
    method:'POST',
    headers: {
        'Content-Type':'application/json',
              'token':localStorage.getItem('token'),
              'role':localStorage.getItem('role')
  },
  body: JSON.stringify({
    empId: id,
    approval: flag
  })
    })
    const ans= await response.json();
    write();
    pendingEmployee();

  if (response.ok) {      
      // Fire success popup immediately
      toast.success(flag ? 'Employee Approved Successfully!' : 'Employee Rejected Successfully!');
    } else {
      toast.error('Could not process approval.');
    }
  }


  async function write() {
  
      const response = await fetch(
        'http://localhost:3000/office/members',
        {
          method: 'GET',
          headers: {
        'Content-Type':'application/json',
              'token':localStorage.getItem('token'),
              'role':localStorage.getItem('role')
        },
        }
      );

      const data = await response.json();
      setEmp(data.details);
   
  }

     async function pendingEmployee() {

      const response = await fetch(
        'http://localhost:3000/admin/get/PendingEmployees',
        {
          method: 'GET',
          headers: {
        'Content-Type':'application/json',
              'token':localStorage.getItem('token'),
              'role':localStorage.getItem('role')
        },
        }
      );

      const data = await response.json();
      setEmplo(data.details);
   
  }

    

  function opening(e) {
    e.preventDefault();
    setShowApproval(true);
  }

  function closing() {
    setShowApproval(false);
  }

  return (
    <div>
      <Toaster/>
      <HeaderSign />

      <div className="Admin">
        <SideBar />

        <div style={{ width: '100%' }}>
          <div className="employeeUpper">
            <div>
              <span>Employees : {Emp.length}</span>
            </div>

            <div>
              <Button
                text="Give Approval"
                onClick={opening}
              />
            </div>
          </div>

          <div>
            <input
              id="employeeSearch"
              type="text"
              placeholder="🔍 Search"
            />
          </div>

          <div className="tableWrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Gmail</th>
                  <th>Date</th>
                  <th>Contact</th>
                </tr>
              </thead>

              <tbody className='emptable'>
                {Emp.map((emp) => (
                  <tr key={emp._id}>
                    <td>
                      <div className="EmployeeName">
                      <div>
                      {emp.name}
                    </div>
<div className="role">{emp.role}</div>
</div>
                    </td>
                    <td>{emp.gmail}</td>
                    <td>{emp.date}</td>
                    <td>{emp.contact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showApproval && (
        <>
          <div
            className="overlay"
            onClick={closing}
          ></div>

          <div className="model">
            <div className='heading'>
              <div >
                <span>Give Approval</span>
              </div>
              <div className='closing' onClick={()=>{closing()}}>
                ❌
              </div>
            </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Gmail</th>
                  <th>Date</th>
                  <th>Contact</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {Emplo.map((emplo) => (
                  <tr key={emplo._id}>
                    <td>{emplo.name}</td>
                    <td>{emplo.gmail}</td>
                    <td>{emplo.timeCreated}</td>
                    <td>{emplo.contact}</td>
                    <td><div onClick={()=>{addingInDB(emplo._id,true)}}>✅</div><div onClick={()=>{addingInDB(emplo._id,false)}}>❌</div></td>
                  </tr> ))}
                 
              </tbody>
            </table>
          </div>
          </div>
        </>
      )}

      <Footer />
    </div>
  );
};

export default Employees;