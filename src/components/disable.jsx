import React, { useState } from "react";

function DisableButton() {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
  };

  return (
    <div>
      <button onClick={handleClick} disabled={clicked}>
        {clicked ? "Button Clicked" : "Click Me"}
      </button>
    </div>
  );
}

export default DisableButton;
