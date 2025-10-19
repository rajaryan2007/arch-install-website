import { useState } from "react";

const CommandBlock = ({ command, description }) => {
 
  const [copyText, setCopyText] = useState('Copy');

  const handleCopy = () => {
    navigator.clipboard.writeText(command).then(() => {
      setCopyText('Copied!');
      setTimeout(() => setCopyText('Copy'), 2000);
    });
  };

  return (
    <div className="mb-4">
      <p className="text-gray-300 mb-2">{description}</p>
      <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
        <pre className="text-yellow-300 overflow-x-auto"><code>{command}</code></pre>
        <button
          onClick={handleCopy}
          className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-1 px-3 rounded-md ml-4 transition-colors duration-200"
        >
          {copyText}
        </button>
      </div>
    </div>
  );
};

export default CommandBlock