import React from "react";
import userImg from "../images/user-1.png";
import coverImg from "../images/cover-pic.png";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
     
      <div className="flex flex-col items-center text-center border-b pb-4">
        <img
          src={coverImg}
          alt="Cover"
          className="w-full h-20 object-cover rounded-md mb-2"
        />
        <img
          src={userImg}
          alt="User"
          className="w-16 h-16 rounded-full border-2 border-white -mt-8"
        />
        <h2 className="font-semibold text-lg mt-2">John Doe</h2>
        <p className="text-sm text-gray-500">Web Developer</p>
       
        
       <Link to={'/profile'}  className="mt-3 text-sm text-blue-500 cursor-pointer border-blue-300 hover:underline">view profile</Link>
      </div>
    
      {/* Connections */}
     <div className="mt-4 border-b pb-4">
  <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-2">
    <p>Connections</p>
    <span className="text-blue-500 font-semibold">125</span>
    <p>Your profile views</p>
    <span className="text-blue-500 font-semibold">24</span>
    <p>Your post views</p>
    <span className="text-blue-500 font-semibold">128</span>
    <p>Your Connections</p>
    <span className="text-blue-500 font-semibold">108</span>
  </div>
  <div className="text-xs text-gray-400">Grow your network</div>
</div>


      
      <div className="mt-4">
        <h4 className="text-sm font-medium mb-2">Recent</h4>
        {["webdevelopment", "reactjs", "tailwindcss", "linkedin", "career", ].map((topic) => 
        ( <p key={topic} className="text-sm text-gray-500 hover:text-blue-500 cursor-pointer">
            <span className="mr-1 text-gray-400">#</span>
            {topic}
          </p>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
