import React, { useContext } from "react";
import {  MyStore } from "../context/Mycontext";

const Navbar = () => {

  let { setToggle }=useContext(MyStore)

  return (
    <div className="flex justify-between items-center bg-black p-2">
      <img
        className="w-20"
        src="https://png.pngtree.com/png-vector/20230831/ourmid/pngtree-man-avatar-image-for-profile-png-image_9197911.png"
      />
      <div className="flex gap-4">
        <p onClick={() => setToggle(false)} className="cursor-pointer">
          Home
        </p>
        <p onClick={() => setToggle(true)} className="cursor-pointer">
          Cart
        </p>
      </div>
      <button className="bg-blue-600 px-4 py-2 rounded ">login</button>
    </div>
  );
};

export default Navbar;
