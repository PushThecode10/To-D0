import React, { useState } from 'react';

const Todoitems = ({ title, description, id, deletedata, editdata }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editDesc, setEditDesc] = useState(description);

  const handleSave = () => {
    editdata(id, editTitle, editDesc);
    setIsEditing(false);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-300">
      <div className="flex items-center justify-between">
        {isEditing ? (
          <div className="flex flex-col gap-1">
            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="border p-1  w-120 rounded-xl text-sm"
            />
            <input
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              className="border p-1 w-120 rounded-xl  text-sm"
            />
          </div>
        ) : (
          <div className="text-left">
            <p className="text-slate-800 font-semibold text-lg">{title}</p>
            <p className="text-slate-600 text-sm mt-1">{description}</p>
          </div>
        )}

        <div className="flex gap-2">
          {isEditing ? (
            <button
              onClick={handleSave}
              className="bg-green-500 hover:bg-green-600 text-white text-center px-5 py-2 w-25  rounded-full text-sm font-medium"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-500 hover:bg-blue-600 text-black px-5 py-1 rounded-full text-sm w-25 font-medium"
            >
              Edit
            </button>
          )}
          <button
            onClick={() => deletedata(id)}
            className="bg-red-500 hover:bg-red-600 text-black px-4 py-1 w-25 rounded-full text-sm font-medium"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Todoitems;