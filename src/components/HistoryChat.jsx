import React from "react";
import { AiOutlineDislike, AiOutlineLike } from "react-icons/ai";
import { CiStar } from "react-icons/ci";
import { FaStar } from "react-icons/fa";

const HistoryChat = ({ chats }) => {
  const { chat, feedback } = chats;
  console.log(chat)
  console.log(feedback)
    

  return (
    <div className="bg-[#BFACE2]">
      {chat.map((c, idx) => {
        return (
          <div key={idx} className="flex gap-x-4 px-4 py-2">
            <div className="min-w-14">
              <img
                src={c.user === "You" ? "./user.png" : "./logo.png"}
                alt={c.user}
                className="w-13 h-13 rounded-full"
              />
            </div>

            <div className="flex flex-col gap-y-4">
              <div>
                <h2 className="font-bold">{c.user}</h2>
                <h5 className="text-sm">{c.message}</h5>
              </div>

              <div className="flex gap-x-4">
                <p className="text-xs text-gray-700 min-w-fit">{c.time}</p>

                {c.user === "You" ? null : chat.length !== idx + 1 ? (
                  // Like / Dislike (for all except last message)
                  <div className="flex gap-x-2 justify-center items-center text-md">
                    <AiOutlineLike
                      className={`cursor-pointer ${
                        c.likeStatus === "Liked" ? "text-blue-500" : ""
                      }`}
                    />
                    <AiOutlineDislike
                      className={`cursor-pointer ${
                        c.likeStatus === "Disliked" ? "text-red-500" : ""
                      }`}
                    />
                  </div>
                ) : (
                  // Star rating (only for last message)
                  <div className="flex justify-center items-center">
                    {[...Array(5)].map((_, i) =>
                      feedback.stars <= i ? (
                        <CiStar
                          className="text-black text-md"
                          key={i}
                        />
                      ) : (
                        <FaStar
                          className="text-black text-sm"
                          key={i}
                        />
                      )
                    )}
                  </div>
                )}
              </div>
                {(c.user !== "You" && feedback.feedback && idx+1 === chat.length) ? (<div>
                    <span className="font-bold">Feedback: </span> {feedback.feedback}
                </div>) : (<></>)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HistoryChat;
