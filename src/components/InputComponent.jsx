import React, { useState } from "react";
import showErrorToast from "./showErrorToast";
import { toast } from "react-toastify";
const InputComponent = ({addFunction}) => {
  const handleSubmit = () => {
    if (!title.trim()) {
      showErrorToast("Title Cannot Be Empty!!!");
      setTitle("");
      return;
    }
    if (!desc.trim()) {
      setDesc("");
      showErrorToast("Description Cannot Be Empty!!!");
      return;
    }
    //add them

    toast.success("Note Added Succeffully", {
      position: "top-center",
      className: "!w-64 sm:!w-80 !text-xs sm:!text-sm",
    });
    addFunction(title,desc);
    setTitle("");
    setDesc("");
  };
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  return (
    <div className=" lg:w-1/3 flex flex-col gap-5 p-7 sm:w-full">
      <div>
        <h2 className="font-bold text-3xl">Add Notes</h2>
      </div>
      <div>
        <hr />
      </div>
      <form>
        <div className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Enter Title"
            className=" p-4 w-full border-gray-400 border-2 rounded-2xl outline-none text-white h-18 text-2xl"
            required
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />
          <textarea
            type="text"
            placeholder="Enter Description.."
            className=" p-4 w-full border-gray-400 border-2 rounded-2xl outline-none text-white h-48 text-2xl"
            required
            value={desc}
            onChange={(e) => {
              setDesc(e.target.value);
            }}
          />
        </div>

        <button
          type="submit"
          className="bg-mauve-600 hover:bg-gray-500 px-5 py-3 rounded-4xl text-xl cursor-pointer mt-2"
          onClick={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          Add Note
        </button>
      </form>
    </div>
  );
};

export default InputComponent;
