
import React, { useState, useEffect } from 'react';

const statuses = [
  'Applied',
  'Interview',
  'Rejected',
  'Offer',
];

// A custom button component for better styling
const StatusButton = ({ status, isActive, onClick }) => {
  const baseClasses = "px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200";
  const activeClasses = "bg-indigo-600 text-white shadow-lg";
  const inactiveClasses = "bg-gray-200 text-gray-700 hover:bg-gray-300";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
    >
      {status}
    </button>
  );
};

// A component to display a single job card
const JobCard = ({ job, onStatusChange }) => {
  const statusColorMap = {
    Applied: 'bg-blue-200 text-blue-800',
    Interview: 'bg-yellow-200 text-yellow-800',
    Rejected: 'bg-red-200 text-red-800',
    Offer: 'bg-green-200 text-green-800',
    'Not Started': 'bg-gray-300 text-gray-800',
  };

  const statusClasses = statusColorMap[job.status] || 'bg-gray-300 text-gray-800';

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusClasses}`}>
          {job.status}
        </span>
      </div>
      <p className="text-gray-600 font-medium">{job.company}</p>
      <p className="text-gray-500 text-sm">Location: {job.location}</p>
      <div className="flex space-x-2 pt-2 border-t border-gray-100">
        {statuses.map(status => (
          <button
            key={status}
            onClick={() => onStatusChange(job.id, status)}
            className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700 hover:bg-indigo-500 hover:text-white transition-colors duration-200"
          >
            {status}
          </button>
        ))}
      </div>
    </div>
  );
};

const App = () => {
  const [jobs, setJobs] = useState([
    { id: 1, title: 'Senior Frontend Engineer', company: 'Google', location: 'Mountain View, CA', status: 'Interview' },
    { id: 2, title: 'UX Designer', company: 'Facebook', location: 'Menlo Park, CA', status: 'Applied' },
    { id: 3, title: 'Data Scientist', company: 'Amazon', location: 'Seattle, WA', status: 'Rejected' },
    { id: 4, title: 'Full Stack Developer', company: 'Microsoft', location: 'Redmond, WA', status: 'Offer' },
  ]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [showAddJob, setShowAddJob] = useState(false);
  const [newJob, setNewJob] = useState({ title: '', company: '', location: '', status: 'Applied' });

  // Update job status
  const handleStatusChange = (id, newStatus) => {
    setJobs(jobs.map(job => (job.id === id ? { ...job, status: newStatus } : job)));
  };

  // Add a new job
  const handleAddJob = (e) => {
    e.preventDefault();
    if (!newJob.title || !newJob.company) return;

    setJobs([
      ...jobs,
      {
        ...newJob,
        id: jobs.length > 0 ? Math.max(...jobs.map(j => j.id)) + 1 : 1,
      },
    ]);
    setNewJob({ title: '', company: '', location: '', status: 'Applied' });
    setShowAddJob(false);
  };

  // Filter jobs based on active status
  const filteredJobs = jobs.filter(job => {
    if (activeFilter === 'All') {
      return true;
    }
    return job.status === activeFilter;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Job Applications</h1>
          <button
            onClick={() => setShowAddJob(!showAddJob)}
            className="px-6 py-2 bg-indigo-600 text-white rounded-full shadow-md hover:bg-indigo-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            {showAddJob ? 'Close' : 'Add New Job'}
          </button>
        </header>

        {/* Add Job Form */}
        {showAddJob && (
          <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
            <h2 className="text-xl font-bold mb-4">Add a new job application</h2>
            <form onSubmit={handleAddJob} className="space-y-4">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Job Title</label>
                <input
                  type="text"
                  value={newJob.title}
                  onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., Senior Software Engineer"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Company</label>
                <input
                  type="text"
                  value={newJob.company}
                  onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., Example Corp."
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Location (Optional)</label>
                <input
                  type="text"
                  value={newJob.location}
                  onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., New York, NY"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200"
              >
                Add Application
              </button>
            </form>
          </div>
        )}

        {/* Filters */}
        <div className="flex space-x-3 mb-8 overflow-x-auto pb-2">
          <StatusButton
            status="All"
            isActive={activeFilter === 'All'}
            onClick={() => setActiveFilter('All')}
          />
          {statuses.map(status => (
            <StatusButton
              key={status}
              status={status}
              isActive={activeFilter === status}
              onClick={() => setActiveFilter(status)}
            />
          ))}
        </div>

        {/* Job List */}
        <div className="grid gap-6">
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                onStatusChange={handleStatusChange}
              />
            ))
          ) : (
            <div className="text-center text-gray-500 py-12">
              <h2 className="text-2xl font-semibold">No applications found.</h2>
              <p className="mt-2">Try adding a new job or changing your filter.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
