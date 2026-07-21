import { Link } from "react-router-dom";
import ChatMockup from "./ChatMockup";

const Hero = () => {
  return (
    <section className="sf-hero">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6">
            <span className="sf-eyebrow">Real-time · Always synced</span>

            <h1>Where conversations never wait.</h1>

            <p className="sf-sub">
              Message friends the moment something happens, share the photo
              before the memory fades, and pick up every thread exactly
              where you left it.
            </p>

            <div className="sf-hero-actions">
              <Link to="/signup" className="sf-btn-solid large">
                Create your account
              </Link>
              <Link to="/login" className="sf-link-inline">
                I already have one →
              </Link>
            </div>
          </div>

          <div className="col-lg-6">
            <ChatMockup />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;