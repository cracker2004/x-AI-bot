import React from "react";
import NavbarTop from "../components/NavbarTop";
import Navbar from "../components/Navbar";
import UserInput from "../components/UserInput";
// import { useLocation } from "react-router-dom";
import HistoryChat from "../components/HistoryChat";

const PastConversations = () => {
  // const { state } = useLocation();
  // const state = JSON.parse(localStorage.getItem("chatHistory"));
  // const chats = JSON.parse(localStorage.getItem("chats"));
  // if (!chats && state) {
  //   localStorage.setItem("chats", JSON.stringify(state));
  // } else if(state){
  //   const temp = [...chats, ...state];
  //   localStorage.setItem("chats", JSON.stringify(temp));
  // }

  // const allChats = JSON.parse(localStorage.getItem("chats"));

  // const getFromStorage = (key) => {
  //   const value = localStorage.getItem(key);
  //   if (!value || value === "undefined") return null;
  //   try {
  //     return JSON.parse(value);
  //   } catch {
  //     return null;
  //   }
  // };


  // let state = getFromStorage("chatHistory");
  // if(JSON.parse(localStorage.getItem("gotData"))){
  //   state = [];
  // }
  // localStorage.setItem("gotData", "true");
  // const chats = getFromStorage("chats");

  // if (!chats && state) {
  //   localStorage.setItem("chats", JSON.stringify(state));
  // } else if (state) {
  //   localStorage.setItem("chats", JSON.stringify([...(chats || []), ...state]));
  // }

  // const allChats = getFromStorage("chats") || [];
  const allChats = JSON.parse(localStorage.getItem("chats")) || [];

  return (
    <div className="h-screen ">
      <NavbarTop />
      <div className="flex">
        <Navbar />

        <div className=" p-2 w-[88vw]  flex flex-col justify-between h-[96.4vh] gap-y-3 pt-10 bg-[#efe8fd]">
          <div className="note">
            <h1 className="text-[#9785BA] text-3xl font-bold ml-4 text-center">
              Past Conversations  
            </h1>
          </div>

          <div className=" h-[80vh] flex flex-col gap-y-4 ">
            <h2 className="text-black font-semibold text-lg pl-5 ">
              Today's Chats
            </h2>
            <div className=" h-[70vh] flex flex-col justify-end-safe gap-y-3 p-5 overflow-y-auto custom-scrollbar ">
              {allChats &&
                allChats.map((e, idx) => <HistoryChat chats={e} key={idx} />)}
            </div>
          </div>

          <div className="">
            <UserInput disabled={true} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PastConversations;

//  PAST CONVERSATIONS VIEW

// return (
//   <div className="bg-gradient-to-r from-[#e7dcfd] to-[#9785BA] p-2 w-[88vw]  flex flex-col justify-between h-[96.4vh] gap-y-3">
//     <div className="">
//       <h2 className="text-[#9785BA] text-3xl font-bold ml-4 text-center">Conversation History</h2>
//     </div>

//     <div className="">
//       <UserInput />
//     </div>
//   </div>
// );
