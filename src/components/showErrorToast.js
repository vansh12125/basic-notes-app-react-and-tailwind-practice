import React from "react";
import { toast } from "react-toastify";

const showErrorToast = (message) => {
  return toast.error(message!=null?message:"Some Error Occured!", {
    position: "top-center",
    className: "!w-64 sm:!w-80 !text-xs sm:!text-sm",
  });
};

export default showErrorToast;
