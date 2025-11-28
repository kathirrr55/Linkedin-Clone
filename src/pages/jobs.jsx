// src/pages/jobs.jsximport React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import ApplyForm from "../components/Applyform";
import { useState,useRef,useEffect,useCallback} from "react";


const sampleJobs = [
  { id: 1, title: "Frontend Developer", company: "TCS", location: "Chennai, Tamil Nadu", type: "Full Time" },
  { id: 2, title: "React Developer", company: "Zoho", location: "Coimbatore, Tamil Nadu", type: "Internship" },
  { id: 3, title: "Java Backend Developer", company: "Infosys", location: "Bangalore, Karnataka", type: "Remote" },
  { id: 4, title: "Fullstack Developer", company: "IBM", location: "Hyderabad, Telangana", type: "Contract" },
  { id: 5, title: "UI/UX Designer", company: "ZeroTech Informative", location: "Karnataka", type: "Remote" },
  { id: 6, title: "Mobile App Developer", company: "L&T Tech", location: "Chennai, Tamil Nadu", type: "Full Time" },
  { id: 7, title: "Software Developer", company: "Wipro", location: "Pune, Maharashtra", type: "Part Time" },
  { id: 8, title: "Technical Support", company: "InfoTech", location: "", type: "Remote" },
];

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    setTimeout(() => {
      setJobs(sampleJobs);
    }, 1000);
  }, []);

  const handleSearch = useCallback(() => {
    if (search.trim() === "") {
      setJobs(sampleJobs);
    } else {
      const filtered = sampleJobs.filter((job) =>
        job.title.toLowerCase().includes(search.toLowerCase())
      );
      setJobs(filtered);
    }
  }, [search]);

  return (
    <div className="w-screen min-h-screen bg-gray-50 px-6 sm:px-10 py-10">
      {/* Page Title */}
      <h2 className="text-3xl font-semibold text-gray-800 mb-8 text-center">
        Job Listings
      </h2>

      {/* Search Section */}
      <div className="text-black-300 flex flex-col sm:flex-row justify-center items-center gap-3 mb-10 w-full mx-10">
        <input
          type="text"
          placeholder="Search jobs..."
          ref={inputRef}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-1/2 md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSearch}
          className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
        >
          Search
        </button>
      </div>

      {/* Job Cards Section */}
      {jobs.length === 0 ? (
        <div className="w-screen flex justify-center items-center h-64">
          <p className="text-gray-500 text-lg animate-pulse">
            Loading jobs...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 w-full">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition flex flex-col justify-between border border-gray-100"
            >
              <div className="p-6">
                <h5 className="text-lg font-semibold text-gray-800 mb-1">
                  {job.title}
                </h5>
                <h6 className="text-sm text-gray-500 mb-3">{job.company}</h6>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  <strong>Location:</strong> {job.location || "Not specified"} <br />
                  <strong>Type:</strong> {job.type}
                </p>
              </div>

              <div className="p-4 border-t flex justify-center bg-gray-50 rounded-b-2xl">
                <Link
                  to="/application"
                  className="text-blue-600 border border-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-200 hover:text-white transition duration-200"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Jobs;
