import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

const MessageList = ({ messages, currUserId }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="wa-messages">
      <div className="wa-day-divider">
        <span>Today</span>
      </div>

      {messages.map((message) => (
        <MessageBubble
          key={message._id}
          message={message}
          isOwn={message.sender?._id === currUserId}
        />
      ))}

      <div ref={bottomRef} />
    </div>
  );
};

export default MessageList;