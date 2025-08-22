import React from 'react'

const SampleQuestion = ({ data, setResponses}) => {

  const handleClick = () => {
    // const res = data.findIndex((d) => d.question === question);
    const now = new Date();
    const time = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

      setResponses((prev) => {
        const temp = [...prev];
        const userQues = {
          user: "You",
          message: data.question,
          time: time,
        };
        temp.push(userQues);
        const aiRes = {
          user: "Soul AI",
          message: data.response,
          time: time,
          likeStatus: "pending",
        };
        temp.push(aiRes);
        return temp;
      });
    }

  return (
    <div className="bg-white p-4 rounded-md text-start">
      <button className="font-semibold text-md cursor-pointer hover:text-gray-700 text-start" onClick={() => handleClick()}>
        {data.question}
      </button>
      <p className="text-sm text-gray-600 mt-2 mb-6 ">
        Get immediate AI genterated response
      </p>
    </div>
  );
};

export default SampleQuestion   