import React, { useState } from "react";
import { AiOutlineDislike } from "react-icons/ai";
import { AiOutlineLike } from "react-icons/ai";

const Message = ({ data, idx, setResponses }) => {
  
  const [mouseIn, setMouseIn] = useState(false);
  
  return (
    <div className=" bg-[#947fba] flex gap-x-4 px-4 py-2 rounded-xl" onMouseEnter={() => setMouseIn(true)} onMouseLeave={() => setMouseIn(false)}>
      <div className="min-w-14 ">
        <img
          src={data.user === "You" ? "./user.png" : "./logo.png"}
          alt={data.user}
          className="w-13 h-13 rounded-full"
        />
      </div>

      <div className="flex flex-col gap-y-4 ">
        <div>
          <span className="font-bold">{data.user}</span>
          <p className="text-sm">{data.message}</p>
        </div>
        <div className="flex gap-x-4">
          <p className="text-xs text-gray-700">{data.time}</p>
          {data.user === "You" ? (
            ""
          ) : (
            <div className={`flex gap-x-2 justify-center items-center text-md ${(mouseIn || data.likeStatus != "pending")? "":"hidden"}`}>
              <AiOutlineLike
                className={`cursor-pointer ${
                  data.likeStatus === "Liked" ? "text-blue-500" : ""
                } `}
                onClick={() =>
                  setResponses((prev) => {
                    const temp = [...prev];
                    temp[idx].likeStatus = "Liked";
                    return temp;
                  })
                }
              />
              <AiOutlineDislike
                className={`cursor-pointer ${
                  data.likeStatus === "Disliked" ? "text-red-500" : ""
                } `}
                onClick={() =>
                  setResponses((prev) => {
                    const temp = [...prev];
                    temp[idx].likeStatus = "Disliked";
                    return temp;
                  })
                }
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Message;
