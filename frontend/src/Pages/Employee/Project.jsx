import React, { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import EmployeeHeader from "../../Components/Header/EmployeeHeader";
import EmployeeSideBar from "./EmployeeSideBar";
import Footer from "../../Components/Footer/footer";

const Project = () => {
  const [projects, setProjects] = useState([]);

  // ---------------- GET PROJECTS ----------------
  const getData = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/Employee/Projects",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            token: localStorage.getItem("token"),
          },
        }
      );

      const data = await response.json();
      console.log("PROJECTS:", data.data);

      // adjust according to backend response
      setProjects(data.data || []);
    } catch (err) {
      console.log("Error fetching projects:", err);
    }
  };

  // call on page load
  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <EmployeeHeader />

      <div className="MainContent">
        <EmployeeSideBar />

        {/* PROJECT LIST */}
        <div>
          {projects.length > 0 ? (
            projects.map((p) => (
              <ProjectCard key={p._id} project={p} />
            ))
          ) : (
            <h3>No Projects Found</h3>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Project;