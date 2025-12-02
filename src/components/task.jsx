import React from "react";
import { useState } from "react";

function ClickButton() {
  const handleClick = () => {
    console.log("Button Clicked");
  };

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

function FunctionBindingExample() {
  const handleClick = () => {
    alert("Function Called!");
  };

  return (
    <div>
      <h2>Function Binding Example</h2>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

function InlineEventHandler() {
  return (
    <div>
      <h2>Inline Event Handler</h2>
      <button onClick={() => console.log("Button Clicked!")}>
        Click Me
      </button>
    </div>
  );
}

function EventObjectExample() {
  const handleClick = (event) => {
    console.log(event);
  };

  return (
    <div>
      <h2>Event Object Example</h2>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

function GreetingButton() {
  const sayHello = (name) => {
    alert("Hello, " + name);
  };

  return (
    <div>
      <h2>Passing Arguments Example</h2>
      <button onClick={() => sayHello("John")}>
        Click Me
      </button>
    </div>
  );
}

function PreventDefaultExample() {
  const [name, setName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Form submitted! Name: " + name);
  };

  return (
    <div>
      <h2>Prevent Default Event</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

function FormSubmitExample() {
  const [inputValue, setInputValue] = useState("");      // current typing value
  const [submittedValue, setSubmittedValue] = useState(""); // value after submit

  const handleSubmit = (event) => {
    event.preventDefault();  // stop page refresh
    setSubmittedValue(inputValue); // save submitted value
  };

  return (
    <div>
      <h2>Form Submit Event</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter something..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>

      <h3>Submitted Value: {submittedValue}</h3>
    </div>
  );
}

function ToggleParagraph() {
  const [isVisible, setIsVisible] = useState(false);

  const handleToggle = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <button onClick={handleToggle}>
        {isVisible ? "Hide Text" : "Show Text"}
      </button>

      {isVisible && <p>This is a toggled paragraph!</p>}
    </div>
  );
}

function MouseOverButton() {
  const handleMouseOver = () => {
    console.log("Mouse Over");
  };

  return (
    <button onMouseOver={handleMouseOver}>
      Hover Over Me
    </button>
  );
}

function KeyPressInput() {
  const handleKeyPress = () => {
    console.log("Key Pressed");
  };

  return (
    <div>
      <input 
        type="text" 
        placeholder="Type something..."
        onKeyDown={handleKeyPress}
      />
    </div>
  );
}

function DisableAfterClick() {
  const [isDisabled, setIsDisabled] = useState(false);

  const handleClick = () => {
    console.log("Button Clicked!");
    setIsDisabled(true); // Disable the button after click
  };

  return (
    <button onClick={handleClick} disabled={isDisabled}>
      {isDisabled ? "Disabled" : "Click Me"}
    </button>
  );
}

export default ClickButton;
export {
  FunctionBindingExample,
  InlineEventHandler,
  EventObjectExample,
  GreetingButton,
  PreventDefaultExample,
  FormSubmitExample,
  ToggleParagraph,
  MouseOverButton,
  KeyPressInput,
  DisableAfterClick
};
