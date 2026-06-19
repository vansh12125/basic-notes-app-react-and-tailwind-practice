import React, { useState } from "react";
import InputComponent from "./components/InputComponent";
import AllNotesComponent from "./components/AllNotesComponent";
import { ToastContainer } from "react-toastify";

const App = () => {
  const [notes, setNotes] = useState([]);

  function addNote(title, desc) {
    setNotes([...notes, { id: Date.now(), title, desc }]);
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  return (
    <div className="bg-gray-900 text-white h-screen w-screen flex flex-col lg:flex-row gap-3 p-7 md:flex-row">
      <ToastContainer />
      <InputComponent addFunction={addNote} />
      <AllNotesComponent allNotes={notes} deleteFunction={deleteNote} />
    </div>
  );
};

export default App;
