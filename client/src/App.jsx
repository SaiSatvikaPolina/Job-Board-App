import { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import JobCard from "./components/JobCard";
import Footer from "./components/Footer";
import AddJobForm from "./components/AddJobForm";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const [jobs, setJobs] = useState([]);

  // Get jobs from backend
  useEffect(() => {
    fetch("https://job-board-backend.onrender.com/jobs")
      .then((response) => response.json())
      .then((data) => {
        console.log("Backend Data:", data);
        setJobs(data);
      })
      .catch((error) => console.log(error));
  }, []);


  // Add new job
  const addJob = (newJob) => {
    fetch("https://job-board-backend.onrender.com/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newJob),
    })
      .then((response) => response.json())
      .then((data) => {
        setJobs([...jobs, data]);
      })
      .catch((error) => console.log(error));
  };


  // Search jobs
  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase())
  );


  return (
    <div className="app">

      <Navbar />


      <Hero
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />


      <AddJobForm addJob={addJob} />


      <section className="jobs">

        <h2>Latest Jobs</h2>


        {filteredJobs.length > 0 ? (

          filteredJobs.map((job) => (

            <JobCard
              key={job.id}
              id={job.id}
              title={job.title}
              company={job.company}
              location={job.location}
              salary={job.salary}
              jobs={jobs}
              setJobs={setJobs}
            />

          ))

        ) : (

          <p>No jobs found.</p>

        )}

      </section>


      <Footer />

    </div>
  );
}

export default App;