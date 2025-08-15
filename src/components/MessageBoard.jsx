import { useState } from "react";

function MessageBoard() {
  const [msgText, setMsgText] = useState("");
  const [msg, setMsg] = useState([]);

  function heandleAddMsg(e) {
    e.preventDefault();
    setMsg([...msg, msgText]);
    setMsgText("");
  }

  function heandleDeleteMsg(msgIndex) {
    const newMsg = msg.filter((item, index) => index != msgIndex);
    setMsg(newMsg);
  }

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <form class="message-input-container" onSubmit={heandleAddMsg}>
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={msgText}
            onChange={(e) => setMsgText(e.target.value)}
          />
        </label>
        <button type="submit" className="submit-message-button">Submit</button>
      </form>
      <div class="board">
        {
          msg.map((item, index) =>
            <div key={index} className="message">
              <h1>{item}</h1>
              <button
                onClick={() => heandleDeleteMsg(index)}
                className="delete-button">x</button>
            </div>
          )
        }
      </div>
    </div>
  );
}

export default MessageBoard;
