const TypingIndicator = ({ show, name }) => {
  if (!show) return null;

  return (
    <div className="wa-typing-bar">
      <div className="wa-typing-bubble">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
};

export default TypingIndicator;