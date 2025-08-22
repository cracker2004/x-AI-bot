import React from 'react'
import Modal from "react-modal";
import { TbBulb } from "react-icons/tb";
import { IoClose } from "react-icons/io5";
import { CiStar } from "react-icons/ci";
import { FaStar } from "react-icons/fa";

const FeedbackModal = ({
  modalIsOpen,
  setModalIsOpen,
  feedbackData,
  setFeedbackData,
  setResponses,
}) => {
  
  const handleSubmit = () => {
    let chats = JSON.parse(localStorage.getItem("chats")) || [];
    // setChatHistory((prev) => {
    //   const temp = [...prev];
    //   temp[temp.length - 1] = {"chat": responses, "feedback": feedbackData};
    //   return temp;
    // });
    chats[chats.length - 1] = { ...chats[chats.length - 1], feedback: feedbackData };
    setResponses([])
    setFeedbackData({
      stars: 0,
      feedback: "",
    });
    localStorage.setItem("chats", JSON.stringify(chats));
    setModalIsOpen(false)
  };
  return (
    <Modal
      isOpen={modalIsOpen}
      onRequestClose={() => setModalIsOpen(false)}
      shouldCloseOnOverlayClick={false}
      className="p-4 rounded-lg bg-[#FAF7FF]  mx-auto shadow-xl outline-none"
      overlayClassName="fixed inset-0 bg-[grey]/70 flex items-center justify-center z-50"
    >
      {/* <button onClick={() => setModalIsOpen(false)}>CLick me</button> */}

      <div className="h-[] w-[] flex flex-col gap-y-2 justify-between">
        <div className="flex justify-between items-start gap-x-15">
          <div className="flex items-end gap-x-2">
            <TbBulb className="text-4xl" />
            <h3 className="text-lg">Provide Additional Feedback</h3>
          </div>
          <button
            className="text-2xl cursor-pointer"
            onClick={() => {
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
              setModalIsOpen(false);
              setFeedbackData({
                stars: 0,
                feedback: "",
              });
              setResponses([]);
            }}
          >
            <IoClose />
          </button>
        </div>

        <div className="flex justify-center items-center w-full gap-x-1.5">
          {[...Array(5)].map((_, i) => {
            if (feedbackData.stars <= i) {
              return (
                <CiStar
                  className="text-purple-400 text-3xl"
                  key={i}
                  onClick={() =>
                    setFeedbackData((prev) => ({ ...prev, stars: i + 1 }))
                  }
                />
              );
            } else {
              return (
                <FaStar
                  className="text-purple-400 text-3xl"
                  key={i}
                  onClick={() =>
                    setFeedbackData((prev) => ({ ...prev, stars: i + 1 }))
                  }
                />
              );
            }
          })}
        </div>

        <textarea
          name=""
          className="h-[20vh] bg-white rounded-lg resize-none outline-gray-400 border-gray-400 p-2 text-gray-700"
          id=""
          onChange={(e) =>
            setFeedbackData((prev) => ({ ...prev, feedback: e.target.value }))
          }
          value={feedbackData.feedback}
          placeholder="Write your valuable feedback..."
        ></textarea>
        <div className="flex justify-center">
          <button
            className="bg-[#c8aaff] rounded-md px-5 py-2 font-semibold text-sm cursor-pointer hover:text-gray-800"
            onClick={() => handleSubmit()}
          >
            Submit
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default FeedbackModal;