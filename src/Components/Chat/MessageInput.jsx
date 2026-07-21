const MessageInput = ({ value, onChange, onSubmit }) => {
  return (
    <div className="wa-input-bar">
      <form className="wa-input-form" onSubmit={onSubmit}>
        <input
          className="wa-text-input"
          placeholder="Type a message"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          type="submit"
          className="wa-send-btn"
          disabled={!value.trim()}
          title="Send"
        >
          ➤
        </button>
      </form>
    </div>
  );
};

export default MessageInput;