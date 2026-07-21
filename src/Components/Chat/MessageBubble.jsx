import { formatTime } from "./Avatarutils";

const MessageBubble = ({ message, isOwn }) => {
  return (
    <div className={`wa-bubble-row ${isOwn ? "out" : "in"}`}>
      <div className={`wa-bubble ${isOwn ? "out" : "in"}`}>
        {/* {!isOwn && (
          <span className="wa-bubble-sender">{message.sender?.name}</span>
        )} */}
        <p className="wa-bubble-text">
          {message.text}
          <div style={{display : "flex", justifyContent :"end", alignItems : "center"}}>
            <p className="wa-bubble-time">
              {formatTime(message.createdAt)}
            </p>
            {isOwn && (
              <p
              className="wa-bubble-time"
                style={{
                  color: message.status === "sent" ? "blue" : "black",
                  fontSize: "11px",
                }}
              >
                {message.status === "sent" ? "✓✓" : "✓✓"}
              </p>
            )}
          </div>
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;
