const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const jobs = [
  {
    id: 1,
    title: "Software Engineer",
    company: "Google",
    location: "Hyderabad",
    salary: "₹12 LPA"
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "Microsoft",
    location: "Bengaluru",
    salary: "₹15 LPA"
  }
];


// Get all jobs
app.get("/jobs", (req, res) => {
  res.json(jobs);
});


// Add new job
app.post("/jobs", (req, res) => {
  const newJob = {
    id: jobs.length + 1,
    ...req.body
  };

  jobs.push(newJob);

  res.json(newJob);
});

app.post("/jobs", (req, res) => {
  const newJob = {
    id: jobs.length + 1,
    ...req.body
  };

  jobs.push(newJob);

  res.json(newJob);
});

app.put("/jobs/:id", (req, res) => {

  const id = Number(req.params.id);

  const job = jobs.find((job) => job.id === id);

  if (!job) {
    return res.status(404).json({
      message: "Job not found"
    });
  }

  job.title = req.body.title;
  job.company = req.body.company;
  job.location = req.body.location;
  job.salary = req.body.salary;


  res.json(job);

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});