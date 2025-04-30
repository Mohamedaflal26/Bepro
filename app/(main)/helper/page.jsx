"use client";
import React, { useState, useEffect } from "react";
import { Brain, ArrowUpIcon, Clipboard, Check } from "lucide-react";
import { fetchAnswer } from "@/actions/answer";

const Page = () => {
  const [question, setQuestion] = useState("");
  const [fullAnswer, setFullAnswer] = useState(""); // Store full response
  const [displayedAnswer, setDisplayedAnswer] = useState(""); // Typing effect response
  const [isAnswered, setIsAnswered] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false); // State to track copied status
  const [typingFinished, setTypingFinished] = useState(false); // Track if typing effect is done

  const TYPING_SPEED = 50; // Speed of typing in milliseconds

  const handleFetchAnswer = async () => {
    if (!question.trim()) return;

    setLoading(true); // Show blinking dot effect
    setDisplayedAnswer(""); // Reset displayed text
    setIsAnswered(true);
    setFullAnswer(""); // Clear previous answer
    setCopied(false); // Reset copied status
    setTypingFinished(false); // Reset typing finished status

    const response = await fetchAnswer(question);
    setFullAnswer(response); // Store full answer
    setLoading(false); // Remove blinking dot effect
  };

  // Typing effect: types words one by one
  useEffect(() => {
    if (fullAnswer) {
      let words = fullAnswer.split(" "); // Split response into words
      let index = 0;

      const typeNextWord = () => {
        if (index < words.length) {
          setDisplayedAnswer((prev) => prev + words[index] + " ");
          index++;
          setTimeout(typeNextWord, TYPING_SPEED);
        } else {
          setTypingFinished(true); // Mark typing as finished
        }
      };

      typeNextWord(); // Start typing effect
    }
  }, [fullAnswer]); // Run effect when full answer is received

  // Copy to clipboard function
  const handleCopy = () => {
    navigator.clipboard.writeText(displayedAnswer);
    setCopied(true); // Show "Copied!" status
    setTimeout(() => setCopied(false), 2000); // Hide "Copied!" after 2 sec
  };

  return (
    <div className="flex flex-col items-center justify-center text-white p-4 h-full">
      {!isAnswered && (
        <div className="text-center mb-8">
          <Brain className="w-12 h-12 mb-2 mx-auto text-white" />
          <h1 className="text-3xl mt-2 text-gray-400">How can I help you today?</h1>
          <br />
          <p className="text-xl text-white">
            This is an AI chatbot built with React 19, Next.js 15, Python, XG-Boost, 
            NLP,<br />Feedforward NN'S and the Ollama SDK.
          </p>
        </div>
      )}

      {/* Response Box */}
      {isAnswered && (
        <div className="p-5 rounded-lg mt-4 w-full max-w-5xl shadow-lg whitespace-pre-line text-lg text-gray-300 flex flex-col relative ">
          {loading ? (
            <span className="text-white text-2xl animate-pulse mr-2">⚪</span> // Blinking circular dot
          ) : (
            <p className="pr-12">{displayedAnswer}</p> // Added padding for copy button
          )}

          {/* Separator Line (Appears After Typing) */}
          {typingFinished && <hr className="border-gray-600 my-3" />}
          
          {/* Copy Button (Moved Lower) */}
          {!loading && typingFinished && (
            <button
              onClick={handleCopy}
              className="absolute bottom-0 left-4 rounded-md transition flex items-center"
            >
              {copied ? <Check size={18} className="text-green-200" /> : <Clipboard size={18} className="text-gray-400" />}

            </button>
          )}
        </div>
      )}

      <div className="relative w-full max-w-5xl mt-8">
        {!question && !isAnswered && (
          <label htmlFor="questionInput" className="absolute top-5 left-5 text-xl text-black">
            Ask a question...
          </label>
        )}

        <input
          id="questionInput"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full p-5 bg-gray-400 rounded-2xl text-xl text-black transition-all duration-300 outline-none"
        />
        <button
          onClick={handleFetchAnswer}
          className="absolute right-3 bottom-3 p-3 bg-black rounded-full transition"
        >
          <ArrowUpIcon className="text-white" />
        </button>
      </div>
    </div>
  );
};

export default Page;
