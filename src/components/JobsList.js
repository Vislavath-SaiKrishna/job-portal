import React from "react";

const JobsList = () => {
  const jobs = [
    { title: "Frontend Developer", company: "TechCorp", location: "San Francisco", type: "Full-time | Remote", link: "#" },
    { title: "Backend Developer", company: "CodeWorks", location: "New York", type: "Full-time | On-Site", link: "#" },
    { title: "Data Scientist", company: "DataWiz", location: "Chicago", type: "Full-time | Remote", link: "#" },
    { title: "UI/UX Designer", company: "DesignStudio", location: "Los Angeles", type: "Contract | On-Site", link: "#" },
    { title: "DevOps Engineer", company: "CloudTech", location: "Seattle", type: "Full-time | Remote", link: "#" },
    { title: "Mobile App Developer", company: "Appify", location: "Austin", type: "Full-time | Remote", link: "#" },
    { title: "Machine Learning Engineer", company: "AI Innovators", location: "Boston", type: "Full-time | On-Site", link: "#" },
    { title: "Product Manager", company: "InnovateCorp", location: "Denver", type: "Full-time | On-Site", link: "#" },
    { title: "Full Stack Developer", company: "BuildIt", location: "San Diego", type: "Part-time | Remote", link: "#" },
    { title: "Blockchain Developer", company: "CryptoLabs", location: "Remote", type: "Contract | Remote", link: "#" },
    { title: "Cloud Architect", company: "CloudWorks", location: "Dallas", type: "Full-time | Remote", link: "#" },
    { title: "SEO Specialist", company: "MarketPro", location: "Phoenix", type: "Part-time | Remote", link: "#" },
    { title: "Cybersecurity Analyst", company: "SecureNet", location: "Atlanta", type: "Full-time | Remote", link: "#" },
    { title: "Game Developer", company: "GameOn", location: "Las Vegas", type: "Full-time | On-Site", link: "#" },
    { title: "Content Writer", company: "WriteHub", location: "Remote", type: "Contract | Remote", link: "#" },
    { title: "Digital Marketing Specialist", company: "AdGuru", location: "Miami", type: "Full-time | On-Site", link: "#" },
    { title: "IT Support Engineer", company: "TechFix", location: "Detroit", type: "Full-time | Remote", link: "#" },
    { title: "E-commerce Manager", company: "ShopEase", location: "Philadelphia", type: "Full-time | Remote", link: "#" },
    { title: "Graphic Designer", company: "PixelPerfect", location: "Portland", type: "Contract | Remote", link: "#" },
    { title: "AI Researcher", company: "FutureAI", location: "Palo Alto", type: "Full-time | On-Site", link: "#" },
  ];

  return (
    <section className="jobs-list container my-5">
      {/* "Available Jobs" Heading */}
      <h2 className="text-center text-primary">Available Jobs</h2>

      {/* Job Listings */}
      <div className="job-cards">
        {jobs.length > 0 ? (
          jobs.map((job, index) => (
            <div key={index} className="job-card">
              <h3>{job.title}</h3>
              <p><strong>Company:</strong> {job.company}</p>
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Type:</strong> {job.type}</p>
              <a href={job.link} target="_blank" rel="noopener noreferrer" className="apply-link">Apply Now</a>
            </div>
          ))
        ) : (
          <p className="no-results">No jobs available</p>
        )}
      </div>
    </section>
  );
};

export default JobsList;
