function JobCard({ id, title, company, location, salary, jobs, setJobs }) {

  const deleteJob = () => {

    fetch(`http://localhost:5000/jobs/${id}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then(() => {
        setJobs(jobs.filter((job) => job.id !== id));
      });

  };


  const editJob = () => {

    const updatedTitle = prompt("Enter job title", title);
    const updatedCompany = prompt("Enter company", company);
    const updatedLocation = prompt("Enter location", location);
    const updatedSalary = prompt("Enter salary", salary);


    fetch(`http://localhost:5000/jobs/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: updatedTitle,
        company: updatedCompany,
        location: updatedLocation,
        salary: updatedSalary,
      }),
    })
      .then((response) => response.json())
      .then((data) => {

        setJobs(
          jobs.map((job) =>
            job.id === id ? data : job
          )
        );

      });

  };


  return (
    <div className="job-card">

      <h3>{title}</h3>

      <p><strong>Company:</strong> {company}</p>

      <p><strong>Location:</strong> {location}</p>

      <p><strong>Salary:</strong> {salary}</p>


      <button>
        Apply Now
      </button>


      <button onClick={editJob}>
        Edit
      </button>


      <button onClick={deleteJob}>
        Delete
      </button>

    </div>
  );
}

export default JobCard;