import React from "react";

const PersonCard = ({ name, job, mutuals, image, isPending, onConnect }) => {
  return (
    <div className="bg-white p-4 rounded shadow-md flex items-center gap-4">
      <img
        src={image}
        alt={name}
        className="w-16 h-16 rounded-full object-cover"
      />
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-sm text-gray-600">{job}</p>
        <p className="text-xs text-blue-500">{mutuals} mutual connections</p>

        {isPending ? (
          <button
            className="mt-2 px-3 py-1 bg-gray-300 text-gray-700 text-sm rounded cursor-default"
            disabled
          >
            Pending
          </button>
        ) : (
          <button
            onClick={onConnect}
            className="mt-2 px-3 py-1 bg-blue-600 text-blue-500 text-sm rounded hover:bg-blue-700"
          >
            Connect
          </button>
        )}
      </div>
    </div>
  );
};

export default PersonCard;
