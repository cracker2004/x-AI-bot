import React from "react";
import data from "../aiData/sampleData.json";

//  onClick={() => setModalIsOpen(true)}

//  { user: "You", message: "Hi!", time: "10:33 AM", likeState: "Disliked" },
//     {
//       user: "Soul AI",
//       message: "Hi! There. How can i assist you today?",
//       time: "10:33 AM",
//       likeState: "Liked",
//     },

const UserInput = ({
  question,
  setQuestion,
  responses,
  setResponses,
  setModalIsOpen,
  disabled,
}) => {
  const handleAsk = (e) => {
    e.preventDefault();
    if (!question) return;
    const res = data.findIndex((d) => d.question === question);
    const now = new Date();
    const time = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    if (res === -1) {
      setResponses((prev) => {
        const temp = [...prev];
        const userQues = {
          user: "You",
          message: question,
          time: time,
        };
        temp.push(userQues);
        const aiRes = {
          user: "Soul AI",
          message: "Sorry, Did not understand your query!",
          time: time,
          likeStatus: "pending",
        };
        temp.push(aiRes);
        return temp;
      });
    } else {
      setResponses((prev) => {
        const temp = [...prev];
        const userQues = {
          user: "You",
          message: question,
          time: time,
        };
        temp.push(userQues);
        const aiRes = {
          user: "Soul AI",
          message: data[res].response,
          time: time,
          likeStatus: "pending",
        };
        temp.push(aiRes);
        return temp;
      });
    }
    setQuestion("");
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!responses.length) return;
    let chats = JSON.parse(localStorage.getItem("chats")) || [];
    chats.push({
      chat: responses,
      feedback: {
        stars: 0,
        feedback: "",
      },
    });
    localStorage.setItem("chats", JSON.stringify(chats));
    // setChatHistory((prev) => {
    //   const temp = [...prev];
    //   temp.push({
    //     chat: responses,
    //     feedback: {
    //       stars: 0,
    //       feedback: "",
    //     },
    //   });
    //   return temp;
    // });
    setQuestion("");

    setModalIsOpen(true);
  };

  return (
    <div className="">
      <form className="flex gap-x-3" onSubmit={(e) => handleAsk(e)}>
        <input
          placeholder="Message Bot AI..."
          type="text"
          className="border-2 border-none p-2 outline-none flex-1 rounded-md bg-white"
          value={question || ""}
          onChange={(e) => setQuestion(e.target.value)}
          disabled={disabled}
        />
        <button
          type="submit"
          className="bg-[#c8aaff] rounded-md px-5 py-2 font-semibold text-sm cursor-pointer hover:text-gray-800"
          disabled={disabled}
        >
          Ask
        </button>
        <button
          type="button"
          className="bg-[#c8aaff] rounded-md px-4 py-2 font-semibold text-sm cursor-pointer hover:text-gray-800"
          onClick={(e) => handleSave(e)}
          disabled={disabled}
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default UserInput;
