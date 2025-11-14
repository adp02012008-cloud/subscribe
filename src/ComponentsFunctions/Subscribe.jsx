import { useState } from "react";

function Subscribe() {
  const [status, setStatus] = useState("UnSubscribed");

  function Change() {
    if (status === "Subscribed") {
      setStatus("Unsubscribed");
    } else {
      setStatus("Subscribed");
    }
  }

  return (
    <>
      <button onClick={Change}>
        {status === "Subscribed" ? "Unsubscribe" : "Subscribe"}
      </button>
    </>
  );
}

export default Subscribe