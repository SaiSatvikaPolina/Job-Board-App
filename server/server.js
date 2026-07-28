const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// Temporary jobs data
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
    title: req.body.title,
    company: req.body.company,
    location: req.body.location,
    salary: req.body.salary
  };

  jobs.push(newJob);

  res.json(newJob);
});


// Update job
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


// Delete job
app.delete("/jobs/:id", (req, res) => {

  const id = Number(req.params.id);

  const index = jobs.findIndex((job) => job.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Job not found"
    });
  }

  jobs.splice(index, 1);

  res.json({
    message: "Job deleted successfully"
  });
});


// Deployment-ready port
const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});