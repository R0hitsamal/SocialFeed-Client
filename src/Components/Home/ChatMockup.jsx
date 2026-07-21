const ChatMockup = () => {
  return (
    <div className="sf-phone">
      <div className="sf-phone-screen">
        <div className="sf-phone-header">
          <span className="dot"></span>
          Rohit
        </div>

        <div className="sf-mock-bubble in b1">Hey! Are we still on for the trip photos?</div>
        <div className="sf-mock-bubble out b2">
          Yes! Uploading them now 📸
        </div>
        <div className="sf-mock-bubble in b3">Can't wait to see them</div>
        <div className="sf-mock-bubble out b4">Sent — check your feed!</div>
        <div className="sf-mock-bubble in b5">Okay</div>
         <div className="sf-typing">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
};

export default ChatMockup;