import React, { useState } from "react";

function NameForm() {
  const [name, setName] = useState("");      // input value
  const [submittedName, setSubmittedName] = useState(""); // displayed value

  const handleSubmit = (e) => {
    e.preventDefault();      // stop page reload
    setSubmittedName(name);  // show the submitted name
  };

  return (
    <div>
      <h2>Name Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      {/* Display the name after submit */}
      {submittedName && <h3>Your Name: {submittedName}</h3>}
    </div>
  );
}

export default NameForm;
