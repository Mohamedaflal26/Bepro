"use client";

import { useSearchParams } from "next/navigation";

const AnswerPage = () => {
  const searchParams = useSearchParams();
  const response = searchParams.get("response") || "No response received.";

  return (
    <div className="flex flex-col items-center justify-center text-white py-60">
      <h1 className="text-3xl text-gray-400 ">AI Response</h1>
      <p className="mt-4 text-lg text-gray-100 max-w-2xl text-center">{response}</p>
    </div>
  );
};

export default AnswerPage;
