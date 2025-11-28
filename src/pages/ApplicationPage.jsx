import React from "react";
import ApplyForm from "../components/Applyform"; // adjust path if needed

const ApplicationPage = () => {
  return (
    <div className=" w-315 bg-gradient-to-r from-white-50 to-white-100 flex items-center justify-center px-4 py-10">
      {/* <div className="w-full max-w-2xl bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Job Application Form
        </h2> */}
        <ApplyForm />
      {/* </div> */}
    </div>
  );
};

export default ApplicationPage;
