import Avatar from "./Avatar";

const ChatListItem = ({ name, lastMessage, time, isActive, onClick }) => {
  return (
    <div
      className={`wa-chat-item ${isActive ? "active" : ""}`}
      onClick={onClick}
    >
      <Avatar name={name} />

      <div className="wa-chat-item-body">
        <div className="wa-chat-item-top">
          <span className="wa-chat-item-name">{name}</span>
          {time && <span className="wa-chat-item-time">{time}</span>}
        </div>
        <p className="wa-chat-item-preview">{lastMessage || "No messages yet"}</p>
      </div>
    </div>
  );
};

export default ChatListItem;