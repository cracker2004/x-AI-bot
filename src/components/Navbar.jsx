import React from "react";
import { PiNotePencil } from "react-icons/pi";
// import { useNavigate  } from 'react-router-dom';
import { RxHamburgerMenu } from "react-icons/rx";

//  <RxHamburgerMenu clasName="text-[#9785BA]" />


const Navbar = () => {
  // const navigate = useNavigate();
  return (
    <div className="w-[12vw]">
      <div className="flex justify-between items-center  bg-[#D7C7F4] p-2">
        <div className="w-8 h-8 rounded-full overflow-hidden">
          <img
            src="./logo.png"
            className="w-full h-full object-cover object-center"
          />
        </div>
        {/* <button
          className="font-medium cursor-pointer hover:text-gray-800"
          onClick={() => {
            navigate("/")         
          }}
        >
          New Chat
        </button> */}
        <a className="font-medium cursor-pointer hover:text-gray-800" href="/" onClick={()=> {localStorage.setItem("gotData", "false");}}>
          New Chat
        </a>
        <PiNotePencil className="text-black text-2xl" />
      </div>
      <div className="flex justify-center items-center">
        <a
          href="/history"
          className="bg-[#D7C7F4] rounded-xl p-3 mt-3 font-semibold text-sm cursor-pointer hover:text-gray-800"
          // onClick={() => {
          //   localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
          // }}
          // onClick={() => navigate("/history", { state: chatHistory })}
        >
          Past Conversations
        </a>
      </div>
    </div>
  );
};

export default Navbar;
