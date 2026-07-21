import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import TypingIndicator from "./TypingIndicator";
import MessageInput from "./MessageInput";

const ChatWindow = ({
  otherUser,
  messages,
  currUserId,
  isOtherUserTyping,
  inputValue,
  onInputChange,
  onSend,
  onBack,
  className = "",
}) => {
  return (
    <div className={`wa-chat-window ${className}`}>
      <ChatHeader user={otherUser} onBack={onBack} />
      <MessageList messages={messages} currUserId={currUserId} />
      <TypingIndicator show={isOtherUserTyping} name={otherUser?.name} />
      <MessageInput
        value={inputValue}
        onChange={onInputChange}
        onSubmit={onSend}
      />
    </div>
  );
};

export default ChatWindow;