import React, { useState } from "react";

function ToggleParagraph() {
  const [isVisible, setIsVisible] = useState(true);

  const toggleParagraph = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <h2>Show / Hide Paragraph</h2>

      <button onClick={toggleParagraph}>
        {isVisible ? "Hide" : "Show"}
      </button>

      {isVisible && (
        <p>
         I love my native place.
        </p>
      )}
    </div>
  );
}

export default ToggleParagraph;
