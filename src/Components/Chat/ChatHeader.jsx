import Avatar from "./Avatar";

const ChatHeader = ({ user, onBack }) => {
  return (
    <div className="wa-chat-header">
      <button className="wa-back-btn d-md-none" onClick={onBack}>
        ←
      </button>

      <Avatar name={user?.name} size={38} />

      <div>
        <p className="wa-chat-header-name">{user?.name}</p>
        <p className="wa-chat-header-status">online</p>
      </div>
    </div>
  );
};

export default ChatHeader;