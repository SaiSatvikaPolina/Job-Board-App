import { useState } from "react";

function AddJobForm({ addJob }) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !company || !location || !salary) {
      alert("Please fill all fields");
      return;
    }

    fetch("http://localhost:5000/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        company,
        location,
        salary,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        addJob(data);
      })
      .catch((error) => {
        console.log("Error adding job:", error);
      });

    setTitle("");
    setCompany("");
    setLocation("");
    setSalary("");
  };

  return (
    <div className="job-form">
      <h2>Add New Job</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          type="text"
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <button type="submit">Add Job</button>
      </form>
    </div>
  );
}

export default AddJobForm;