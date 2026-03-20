import React, { useEffect, useState } from 'react';

export default function JobListPage() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/jobs/")
      .then(res => res.json())
      .then(setJobs)
      .catch(err => console.error("Failed to fetch jobs:", err));
  }, []);

  return (
    <div className="min-h-screen flex flex-col">

      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold text-blue-700">JobPortal</h1>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-6 py-8 flex-1">
        <h2 className="text-2xl font-bold mb-4">Recommended Jobs</h2>

        {jobs.length === 0 ? (
          <p className="text-gray-500">No Jobs Found</p>
        ) : (
          jobs.map(job => (
            <div key={job.id} className="rounded-lg border bg-white p-5 mb-4">

              <h3 className="text-lg font-semibold text-blue-700">
                {job.title}
              </h3>

              <p className="text-gray-700">{job.company}</p>

              <p className="text-xs text-gray-500">
                {new Date(job.posted_on).toLocaleDateString("en-us", {
                  month: "short",
                  day: "numeric",
                  year: "numeric"
                })}
              </p>

              <div className="mt-2 text-sm text-gray-600">
                📍 {job.location} | 💰 {job.salary_range}
              </div>

            </div>
          ))
        )}
      </main>

    </div>
  );
}