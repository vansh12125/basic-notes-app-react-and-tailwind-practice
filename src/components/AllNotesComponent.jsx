import React from "react";
import NotesCards from "./NotesCards";

const AllNotesComponent = ({ allNotes, deleteFunction }) => {
  return (
    <div className="lg:w-2/3 md:w-2/3 sm:w-full h-full flex flex-col lg:border-l-4 md:border-l-4 border-gray-500 px-4 ">
      <div className=" font-bold text-3xl p-6">
        <h1>Your Notes</h1>
      </div>
      <div>
        <hr />
      </div>
      <div
        id="card-cont"
        className=" mt-5.5 h-full flex flex-wrap overflow-auto gap-3 justify-start px-1 py-4"
      >
        {allNotes.map((elem) => (
          <NotesCards
            key={elem.id}
            id={elem.id}
            title={elem.title}
            desc={elem.desc}
            deleteFunction={deleteFunction}
          />
        ))}
      </div>
    </div>
  );
};

export default AllNotesComponent;
