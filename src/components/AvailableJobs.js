import React from "react";

// Job Card Component
const JobCard = ({ job }) => {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Duration:</strong> {job.duration}</p>
      <p><strong>Salary:</strong> {job.salary}</p>
      <p><strong>Type:</strong> {job.type}</p>
      <a href={job.applyLink} className="apply-button">Apply Now</a>
    </div>
  );
};

// Advertisement Component
const AdvertisementCard = ({ ad }) => {
  return (
    <div className="advertisement-card">
      <h4>{ad.title}</h4>
      <p>{ad.description}</p>
      <p><strong>Offer:</strong> {ad.offer}</p>
      <a href={ad.link} className="enroll-button">Enroll Now</a>
    </div>
  );
};

const AvailableJobs = () => {
  // Example job listings
  const jobs = Array.from({ length: 20 }, (_, index) => ({
    title: `Job Title ${index + 1}`,
    company: `Company ${index + 1}`,
    location: `Location ${index + 1}`,
    duration: `${index % 6 + 1} months`,
    salary: `$${(index + 1) * 1000}/month`,
    type: index % 2 === 0 ? "Full-time" : "Internship",
    applyLink: "#"
  }));

  // Example advertisements
  const advertisements = [
    {
      title: "Get Internship and Job Preparation Training FREE!",
      description: "By enrolling in trainings at 55%+10% OFF!",
      offer: "Use coupon: CITY10 | Offer ends in 1d 06h",
      link: "#"
    },
    {
      title: "Exclusive Training Program",
      description: "Enhance your skills in Biotech and Pharma.",
      offer: "Limited slots available. Enroll today!",
      link: "#"
    }
  ];

  return (
    <div className="available-jobs-container">
      {/* Advertisement Section */}
      <div className="advertisement-section">
        {advertisements.map((ad, index) => (
          <AdvertisementCard key={index} ad={ad} />
        ))}
      </div>

      {/* Jobs Section */}
      <h2 className="jobs-title">Available Jobs</h2>
      <div className="job-list">
        {jobs.map((job, index) => (
          <JobCard key={index} job={job} />
        ))}
      </div>
    </div>
  );
};

export default AvailableJobs;
