import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="sf-cta">
      <div className="container">
        <h2>Your people are already here.</h2>
        <p>Create a free account and start chatting in seconds.</p>
        <Link to="/signup" className="sf-btn-solid large">
          Create your account
        </Link>
      </div>
    </section>
  );
};

export default CTASection;