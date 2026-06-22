import React, { useState } from "react";

export default function Form() {
  const [message, setMessage] = useState("Hello");
  const [to, setTo] = useState("Vusal");

  const handleMessage = (e) => {
    setMessage(e.target.value);
  };

  const handleSelect = (e) => {
    setTo(e.target.value);
  };

  const handleSubmit=(e)=>{
    e.preventDefault();
    setTimeout(() => {
        alert(`Message ${message} sent to ${to}`);
    }, 2000);
  }

  return (
    <div >
      <form onSubmit={handleSubmit}>
        <h1>Current message {message}</h1>
        <h1>Message to {to}</h1>
        <section>
          <label>
            To :
            <select value={to} onChange={handleSelect}>
              <option value="Zakir">Zakir</option>
              <option value="Vusal">Vusal</option>
              <option value="Kenan">Kenan</option>
            </select>
          </label>
        </section>

        <section>
          <textarea
            onChange={handleMessage}
            placeholder="Enter message"
            value={message}
          ></textarea>
        </section>

        <section>
          <button type="submit">Submit</button>
        </section>
      </form>
    </div>
  );
}
