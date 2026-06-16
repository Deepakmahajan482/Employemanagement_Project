import React, { useState, useEffect } from "react";

import EmployeeHeader from "../../Components/Header/EmployeeHeader";
import EmployeeSideBar from "./EmployeeSideBar";
import Footer from "../../Components/Footer/footer";
import TeamCard from "./TeamCard";
import ProjectCard from "../Employee/ProjectCard";
import "./EmployeeSideBar.css";

const EmployeeDashBoard = () => {
  const [approval, setApproval] = useState(true);
  const [signInTime, setSignInTime] = useState(null);
  const [signOutTime, setSignOutTime] = useState(null);
  const [Team, setTeam] = useState([]);
  const [role, setRole] = useState("");
  
  // MODAL STATES
  const [showModal, setShowModal] = useState(false);
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    getData();
    setRole(localStorage.getItem('role'));
  }, []);

  // ---------------- TEAM DATA ----------------
  const getData = async () => {
    const response = await fetch("http://localhost:3000/employee/team", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        token: localStorage.getItem("token"),
      },

    });

    const data = await response.json();
    setTeam(data.message.employess);
    console.log(data.message)
  
  };

  // ---------------- GET MEMBERS ----------------
const getMembers = async () => {
  try {
    const response = await fetch("http://localhost:3000/office/members", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        token: localStorage.getItem("token"),
      },
    });

    const data = await response.json();

    console.log("MEMBERS API:", data);

    // ✅ correct field = details
    setMembers(data.details || []);
  } catch (err) {
    console.error(err);
    setMembers([]);
  }
};

  // ---------------- ADD TEAM MEMBER ----------------
  const AddTeam = async (id) => {
    const response = await fetch(
      "http://localhost:3000/Employee/add/employee/underManager",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: localStorage.getItem("token"),
        },
        body: JSON.stringify({ empId:id }),
      }
    );

    const data = await response.json();
    console.log("Added:", data);
    getData();
  };

  // ---------------- TIME HELP ----------------
  const getCurrentTime = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  };

  // ---------------- SIGN IN ----------------
  const handleSignIn = async () => {
    const time = getCurrentTime();
    setSignInTime(time);
    setApproval(false);

    const response = await fetch(
      "http://localhost:3000/Employee/time/signin",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: localStorage.getItem("token"),
        },
        body: JSON.stringify({ signin: time }),
      }
    );

    const data = await response.json();
    console.log(data);
  };

  // ---------------- SIGN OUT ----------------
  const handleSignOut = async () => {
    const time = getCurrentTime();
    setSignOutTime(time);
    setApproval(true);

    await fetch("http://localhost:3000/Employee/time/signout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: localStorage.getItem("token"),
      },
      body: JSON.stringify({ signout: time }),
    });

    if (signInTime) {
      console.log(`WORK SESSION: ${signInTime} → ${time}`);
    }
  };

  // ---------------- WORK TIME ----------------
  const timeWorked = async () => {
    const today = new Date();
    const date = today.toISOString().split("T")[0];

    const response = await fetch(
      `http://localhost:3000/Employee/time/work/${date}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          token: localStorage.getItem("token"),
        },
      }
    );

    const data = await response.json();
    document.getElementById("timework").innerText =
      Math.round(data.timework) + " Hr";
  };

  // ---------------- UI ----------------
  return (
    <div>
      <EmployeeHeader />

      <div className="MainContent">
        <EmployeeSideBar />

        {/* TEAM */}
       {role=='Manager' &&  <div className="Team">
          <span>MY TEAM</span>
    {Team.map((emp) => (
    <div key={emp.id} className="memberItem">
      <h4>{emp.name}</h4>
      <p>{emp.gmail}</p>
    </div>
  ))}
      
          <button
            onClick={() => {
              setShowModal(true);
              getMembers();
            }}
          >
            + ADD NEW MEMBER
          </button>
        </div>
}
        {/* TIME TRACKING */}
        <div className="DailyTimeTracking">
          <span>Daily Time Tracking</span>
          <hr />

          <span>TODAY'S ATTENDANCE</span>

          {approval ? (
            <button
              className="Signin"
              onClick={handleSignIn}
            >
              SIGNIN
            </button>
          ) : (
            <button
              className="Signout"
              onClick={() => {
                handleSignOut();
                timeWorked();
              }}
            >
              SIGNOUT
            </button>
          )}

          <hr />

          <h3>Sign In Time: {signInTime || "--:--"}</h3>
          <h3>Sign Out Time: {signOutTime || "--:--"}</h3>

          <hr />

          <span>TOTAL TIME WORKED</span>
          <h1>
            {signInTime && signOutTime
              ? `${signInTime} → ${signOutTime}`
              : "00:00"}
            <br />
            <br />
            
          </h1>
        </div>
      </div>

      <Footer />

      {/* ---------------- MODAL ---------------- */}
      {showModal && (
        <div className="modalOverlay">
          <div className="modalBox">
            <h2>Select Member</h2>

            <button onClick={() => setShowModal(false)}>Close</button>

            <div className="memberList">
              {members.map((m, index) => (
                <div key={index} className="memberItem">
                  <span>{m.gmail || m.email}</span>

                  <button
                    onClick={() => {
                      const id = m.id;
                      setSelectedMember(id);
                      AddTeam(id);
                      setShowModal(false);
                    }}
                  >
                    ✔ Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeDashBoard;