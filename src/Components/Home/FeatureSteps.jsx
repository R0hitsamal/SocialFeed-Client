const steps = [
  {
    mark: "Sent",
    title: "Type once, reach anyone",
    body: "Start a conversation with one person or a whole group in a couple of taps — no waiting for a page to catch up.",
  },
  {
    mark: "Delivered ✓✓",
    title: "Photos and replies, live",
    body: "Every message, photo, and reply lands the instant it's sent, so the conversation always feels like you're in the same room.",
  },
  {
    mark: "Seen ✓✓",
    title: "Know when you're in sync",
    body: "Typing indicators and read receipts mean you're never guessing whether the other person actually saw it.",
  },
];

const FeatureSteps = () => {
  return (
    <section className="sf-steps">
      <div className="container">
        <div className="sf-steps-head">
          <h2>Built around how a real conversation moves</h2>
          <p>
            SocialFeed follows a message from the moment you hit send to the
            moment it's read — nothing more, nothing less.
          </p>
        </div>

        <div className="row g-4">
          {steps.map((step) => (
            <div className="col-md-4 sf-step" key={step.mark}>
              <span className="sf-step-mark">{step.mark}</span>
              <h4>{step.title}</h4>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSteps;