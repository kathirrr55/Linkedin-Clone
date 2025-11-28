import React from "react";

const Widgets = () => {
  const trendingTopics = [
    { title: "React 19 is coming!", readers: "5,430" },
    { title: "Tailwind tips and tricks", readers: "3,200" },
    { title: "Fullstack Dev Roadmap 2025", readers: "2,890" },
    { title: "Java vs Kotlin: What's better?", readers: "2,120" },
    { title: "Remote work in India", readers: "1,800" },
     { title: "React 19 is coming!", readers: "5,430" },
    { title: "Tailwind tips and tricks", readers: "3,200" },
    { title: "Fullstack Dev Roadmap 2025", readers: "2,890" },
    { title: "Java vs Kotlin: What's better?", readers: "2,120" },
    { title: "Remote work in India", readers: "1,800" },

     { title: "React 19 is coming!", readers: "5,430" },
    { title: "Tailwind tips and tricks", readers: "3,200" },
    { title: "Fullstack Dev Roadmap 2025", readers: "2,890" },
    { title: "Java vs Kotlin: What's better?", readers: "2,120" },
    { title: "Remote work in India", readers: "1,800" },

  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold mb-3">LinkedIn News</h2>

      <div className="space-y-4 text-sm">
        {trendingTopics.map((topic, index) => (
          <div key={index} className="flex flex-col border-b pb-3">
            <p className="font-medium hover:text-blue-500 cursor-pointer">
              • {topic.title}
            </p>
            <span className="text-gray-500 text-xs">{topic.readers} readers</span>
          </div>
        ))}
      </div>

      <button className="mt-4 text-blue-600 text-sm cursor-pointer hover:underline">
        Show more
      </button>
    </div>
  );
};

export default Widgets;
