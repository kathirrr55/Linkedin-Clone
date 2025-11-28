// import React, { useState, useEffect } from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import Header from "./components/Header";
// import Sidebar from "./components/Sidebar";
// import Feed from "./components/Feed";
// import Widgets from "./components/Widgets";

// import Mynetwork from "./pages/Mynetwork";
// import Jobs from "./pages/jobs";
// import Profile from "./pages/profile";
// import ApplicationPage from "./pages/ApplicationPage";
// import Messaging from "./pages/Messaging";
// import Login from "./pages/login";

// import AdminDashboard from "./pages/Admin/AdminDashboard";
// import ManageUsers from "./pages/Admin/ManageUsers";
// import ManagePosts from "./pages/Admin/ManagePosts";

// const App = () => {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Check login state from localStorage or sessionStorage
//   useEffect(() => {
//     const loggedIn =
//       localStorage.getItem("isLoggedIn") === "true" ||
//       sessionStorage.getItem("isLoggedIn") === "true";
//     setIsLoggedIn(loggedIn);
//   }, []);

//   return (
//     <BrowserRouter>
//       <div className="bg-gray-100 min-h-screen">
//         {/* Show Header only when logged in */}
//         {isLoggedIn && <Header setIsLoggedIn={setIsLoggedIn} />}

//         <Routes>
//           {/* Login Page (Full screen) */}
//           {!isLoggedIn ? (
//             <Route
//               path="*"
//               element={
//                 <div className="w-screen h-screen">
//                   <Login setIsLoggedIn={setIsLoggedIn} />
//                 </div>
//               }
//             />
//           ) : (
//             <>
//               {/* Home Page */}
//               <Route
//                 path="/"
//                 element={
//                   <div className="w-screen mx-auto px-4 py-6 flex flex-col md:flex-row gap-6">
//                     <div className="md:w-1/4">
//                       <Sidebar />
//                     </div>
//                     <div className="md:w-2/4">
//                       <Feed />
//                     </div>
//                     <div className="md:w-1/4 hidden lg:block">
//                       <Widgets />
//                     </div>
//                   </div>
//                 }
//               />

//               {/* Other Pages */}
//               <Route path="/jobs" element={<Jobs />} />
//               <Route path="/application" element={<ApplicationPage />} />
//               <Route path="/profile" element={<Profile />} />
//               <Route path="/mynetwork" element={<Mynetwork />} />
//               <Route path="/messaging" element={<Messaging />} />

//               {/* Admin Pages */}
//               <Route path="/admin/dashboard" element={<AdminDashboard />} />
//               <Route path="/admin/users" element={<ManageUsers />} />
//               <Route path="/admin/posts" element={<ManagePosts />} />

//               {/* Prevent logged-in user from seeing login again */}
//               <Route path="/login" element={<Navigate to="/" />} />
//             </>
//           )}
//         </Routes>
//       </div>
//     </BrowserRouter>
//   );
// };

// export default App;



import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Feed from "./components/Feed";
import Widgets from "./components/Widgets";

import Mynetwork from "./pages/Mynetwork";
import Jobs from "./pages/jobs";
import Profile from "./pages/profile";
import ApplicationPage from "./pages/ApplicationPage";
import Messaging from "./pages/Messaging";
import Login from "./pages/login";

import AdminDashboard from "./pages/Admin/AdminDashboard";
import ManageUsers from "./pages/Admin/ManageUsers";
import ManagePosts from "./pages/Admin/ManagePosts";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 🧠 Check login state from localStorage or sessionStorage
  useEffect(() => {
    const loggedIn =
      localStorage.getItem("isLoggedIn") === "true" ||
      sessionStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, []);
  
 return (
    <div className="bg-gray-100 min-h-screen">
      {/* Show Header only when logged in */}
      {isLoggedIn && <Header />}

      <Routes>
        {/* If not logged in → show only Login page */}
        {!isLoggedIn ? (
          <>
            {/* Any route redirects to Login */}
            <Route
              path="*"
              element={<Login setIsLoggedIn={setIsLoggedIn} />}
            />
          </>
        ) : (
          <>
            {/* Redirect from login to home after successful login */}
            <Route path="/login" element={<Navigate to="/" />} />

            {/* Home Page */}
            <Route
              path="/"
              element={
                <div className="w-screen mx-auto px-4 py-6 flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/4">
                    <Sidebar />
                  </div>
                  <div className="md:w-2/4">
                    <Feed />
                  </div>
                  <div className="md:w-1/4 hidden lg:block">
                    <Widgets />
                  </div>
                </div>
              }
            />

            {/* Other Pages */}
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/application" element={<ApplicationPage />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/mynetwork" element={<Mynetwork />} />
            <Route path="/messaging" element={<Messaging />} />

            {/* Admin Pages */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<ManageUsers />} />
            <Route path="/admin/posts" element={<ManagePosts />} />

            {/* Fallback redirect */}
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
    </div>
  );
};

export default App;