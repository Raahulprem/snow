import React from "react";
import Editor from "@monaco-editor/react"; // Assuming you're using Monaco Editor

const ReadOnlyEditorsList = ({ valuesArray }: { valuesArray: string[] }) => {
  return (
    <div className="editor-list max-w-[1024px]">
      {valuesArray.map((value, index) => (
        <div className="mb-4" key={index}>
          <h3 className="mb-2">
            {index === 0 ? "Initial Mail" : `Stage ${index}`}
          </h3>
          <div className="rounded-[24px] overflow-hidden">
            <Editor
              key={index}
              height="200px" // Set a fixed height for each editor
              theme="vs-dark" // Dark theme
              language="markdown" // Change language if needed
              value={value} // Pre-populate with value from array
              options={{
                lineNumbers: "on", // Enable line numbers
                scrollBeyondLastLine: false, // Disable scrolling beyond last line
                readOnly: true, // Disable editing
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReadOnlyEditorsList;
