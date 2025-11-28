import React, { useState, useEffect, useMemo } from "react";
import PersonCard from "../components/PersonCard";

const samplePeople = [
  {
    name: "Dhanya",
    job: "Dhanya MernStack Developer at KGiSL",
    mutuals: 6,
    image: "https://randomuser.me/api/portraits/women/77.jpg",
  },
  {
    name: "Aarthi Raj",
    job: "Frontend Developer at TCS",
    mutuals: 8,
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Karthik S",
    job: "UI/UX Designer at Zoho",
    mutuals: 15,
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Divya Menon",
    job: "Software Engineer at Infosys",
    mutuals: 6,
    image: "https://randomuser.me/api/portraits/women/48.jpg",
  },
  {
    name: "James Gosling",
    job: "Java Developer",
    mutuals: 7,
    image: "https://randomuser.me/api/portraits/women/98.jpg",
  },
  {
    name: "Dennis Ritchie",
    job: "Software Engineer at Infosys",
    mutuals: 6,
    image: "https://randomuser.me/api/portraits/women/38.jpg",
  },
  {
    name: "Nithya Menon",
    job: "Software testing at Zoho",
    mutuals: 6,
    image: "https://randomuser.me/api/portraits/women/60.jpg",
  },
];

const Mynetwork = () => {
  const [people, setPeople] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setPeople(samplePeople);
      setPendingRequests(new Array(samplePeople.length).fill(false));
    }, 1000);
  }, []);

  const sortedPeople = useMemo(() => {
    return [...people].sort((a, b) => b.mutuals - a.mutuals);
  }, [people]);

  const handleConnect = (index) => {
    const updated = [...pendingRequests];
    updated[index] = true;
    setPendingRequests(updated);

    setTimeout(() => {
      alert(`Connected with ${people[index].name}`);
    }, 1500);
  };

//   return (
//     <div className="w-full mx-0 px-0">

//       <h1 className="text-3xl font-bold mb-6 ">My Network</h1>

//       {people.length === 0 ? (
//         <p className="text-gray-500">Loading connections...</p>
//       ) : (
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {sortedPeople.map((person, idx) => (
//             <PersonCard
//               key={idx}
//               {...person}
//               isPending={pendingRequests[idx]}
//               onConnect={() => handleConnect(idx)}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Mynetwork;
return (
  <>
  <div className="w-screen ">
    {people.length === 0 ? (
      <div className="w-screen flex justify-center items-center mt-20">
        <p className="text-gray-500 text-lg animate-pulse">
          Loading connections...
        </p>
      </div>
    ) : (
      <div className="w-screen justify-center grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5 p-5">
        {sortedPeople.map((person, idx) => (
          <PersonCard
            key={idx}
            {...person}
            isPending={pendingRequests[idx]}
            onConnect={() => handleConnect(idx)}
          />
        ))}
      </div>
    )}
  </div>
  </>
);
};

export default Mynetwork;
