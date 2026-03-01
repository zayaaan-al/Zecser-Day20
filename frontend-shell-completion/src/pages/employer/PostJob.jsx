import { useState } from "react";
import JobPostForm from "../../components/employer/JobPostForm";

export default function PostJob() {
  const [jobs, setJobs] = useState([]);

  const addJob = (job) => {
    setJobs([job, ...jobs]);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Post New Job
      </h2>

      <JobPostForm addJob={addJob} />
    </div>
  );
}