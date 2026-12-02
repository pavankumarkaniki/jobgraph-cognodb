
import React, { useMemo, useState } from "react";

const sampleJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore",
    type: "Full-time",
    salary: "₹8–12 LPA",
    skills: ["React", "JavaScript", "CSS"],
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "Microsoft",
    location: "Hyderabad",
    type: "Full-time",
    salary: "₹10–15 LPA",
    skills: ["Node.js", "Express", "MongoDB"],
  },
  {
    id: 3,
    title: "React Developer Intern",
    company: "Startup Labs",
    location: "Remote",
    type: "Internship",
    salary: "₹20,000/month",
    skills: ["React", "JavaScript"],
  },
  {
    id: 4,
    title: "Full Stack Developer",
    company: "Amazon",
    location: "Chennai",
    type: "Full-time",
    salary: "₹9–14 LPA",
    skills: ["React", "Node.js", "MongoDB"],
  },
];

export default function JobSearch() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [jobType, setJobType] = useState("All");

  const filteredJobs = useMemo(() => {
    const query = search.toLowerCase().trim();

    return sampleJobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(query)
        );

      const matchesLocation =
        location === "All" || job.location === location;

      const matchesType =
        jobType === "All" || job.type === jobType;

      return matchesSearch && matchesLocation && matchesType;
    });
  }, [search, location, jobType]);

  return (
    <section style={styles.container}>
      <h2>Find Your Next Opportunity</h2>
      <p>Search jobs by title, company, skills, and location.</p>

      <div style={styles.filters}>
        <input
          style={styles.input}
          type="search"
          placeholder="Search jobs or skills..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search jobs or skills"
        />

        <select
          style={styles.input}
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          aria-label="Filter by location"
        >
          <option value="All">All locations</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Chennai">Chennai</option>
          <option value="Remote">Remote</option>
        </select>

        <select
          style={styles.input}
          value={jobType}
          onChange={(event) => setJobType(event.target.value)}
          aria-label="Filter by job type"
        >
          <option value="All">All job types</option>
          <option value="Full-time">Full-time</option>
          <option value="Internship">Internship</option>
        </select>
      </div>

      <p aria-live="polite">
        {filteredJobs.length} opportunities found
      </p>

      <div style={styles.grid}>
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <article key={job.id} style={styles.card}>
              <h3>{job.title}</h3>
              <p><strong>{job.company}</strong></p>
              <p>{job.location} · {job.type}</p>
              <p>{job.salary}</p>

              <div style={styles.skills}>
                {job.skills.map((skill) => (
                  <span key={skill} style={styles.tag}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))
        ) : (
          <p>No matching jobs found. Try changing your filters.</p>
        )}
      </div>
    </section>
  );
}

const styles = {
  container: {
    maxWidth: "1000px",
    margin: "40px auto",
    padding: "24px",
    fontFamily: "Arial, sans-serif",
    color: "#202124",
  },
  filters: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    margin: "24px 0",
  },
  input: {
    flex: "1 1 200px",
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "16px",
  },
  card: {
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "18px",
    background: "#ffffff",
  },
  skills: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginTop: "12px",
  },
  tag: {
    background: "#f3e8ff",
    color: "#6b21a8",
    padding: "5px 9px",
    borderRadius: "6px",
    fontSize: "12px",
  },
};
