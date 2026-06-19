import React from "react";

const NotesCards = ({ id, title, desc, deleteFunction }) => {
  return (
    <div className="relative h-55 w-45 p-2.5 rounded-2xl flex flex-col gap-3 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.3),rgba(0,0,0,0.8)),url('https://images.unsplash.com/photo-1517842645767-c639042777db')] bg-cover bg-center transition-all duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
      <button
        onClick={() => {
          deleteFunction(id);
        }}
        className="absolute top-2 right-2 h-6 w-6 rounded-full bg-red-500 text-white text-xs cursor-pointer hover:bg-red-600"
      >
        ✕
      </button>

      <div>
        <h3 className="text-2xl">{title}</h3>
      </div>

      <div className="text-sm">{desc}</div>
    </div>
  );
};

export default NotesCards;
