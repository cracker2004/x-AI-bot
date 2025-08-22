import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import SampleQuestion from "../components/SampleQuestion";
import data from "../aiData/sampleData.json";
import UserInput from "../components/UserInput";
import Message from "../components/Message";
import NavbarTop from "../components/NavbarTop";
import Navbar from "../components/Navbar";
import FeedbackModal from "../components/FeedbackModal";
import { useLocation } from "react-router-dom";

Modal.setAppElement("#root");

const Home = () => {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [responses, setResponses] = useState([]);
  const [feedbackData, setFeedbackData] = useState({
    stars: 0,
    feedback: "",
  })
  const location = useLocation();

  useEffect(() => {}, [location.state?.refresh]);

  return (
    <div className="">
      <NavbarTop />
      <div className="flex">
        <Navbar
          setResponses={setResponses}
          setQuestion={setQuestion}
          // chatHistory={chatHistory}
        />

        {responses.length === 0 ? (
          <div className="bg-gradient-to-r from-[#e7dcfd] to-[#9785BA] p-2 w-[88vw]  flex flex-col h-[96.4vh]">
            <header className="flex-1">
              <h1 className="text-[#9785BA] text-3xl font-bold ml-4">Bot AI</h1>
            </header>

            <div className="flex-2 flex flex-col justify-between">
              <div className="flex flex-col justify-center items-center gap-1">
                <h3 className="text-2xl font-semibold">
                  How Can I Help You Today?
                </h3>
                <img
                  src="./logo.png"
                  alt="Bot AI"
                  className="h-13 w-13 rounded-full"
                />
              </div>

              <div className="flex flex-col justify-between gap-y-10 p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-5 ">
                  {[...Array(4)].map((_, i) => (
                    <SampleQuestion
                      key={i}
                      data={data[i]}
                      setResponses={setResponses}
                    />
                  ))}
                </div>

                <UserInput
                  question={question}
                  setQuestion={setQuestion}
                  responses={responses}
                  setResponses={setResponses}
                  setModalIsOpen={setModalIsOpen}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-[#e7dcfd] to-[#9785BA] p-2 w-[88vw]  flex flex-col justify-between h-[96.4vh] gap-y-3">
            <div className="">
              <h1 className="text-[#9785BA] text-3xl font-bold ml-4">Bot AI</h1>
            </div>

            <div className=" h-[80vh] flex flex-col justify-end-safe gap-y-3 p-5 overflow-y-auto custom-scrollbar">
              {responses.map((data, idx) => (
                <Message
                  data={data}
                  idx={idx}
                  key={idx}
                  setResponses={setResponses}
                />
              ))}
            </div>
            <FeedbackModal
              modalIsOpen={modalIsOpen}
              setModalIsOpen={setModalIsOpen}
              feedbackData={feedbackData}
              setFeedbackData={setFeedbackData}
              setResponses={setResponses}
            />
            <div className="">
              <UserInput
                question={question}
                setQuestion={setQuestion}
                responses={responses}
                setResponses={setResponses}
                setModalIsOpen={setModalIsOpen}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
