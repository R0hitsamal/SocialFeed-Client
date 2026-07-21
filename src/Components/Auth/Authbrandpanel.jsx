import { Link } from "react-router-dom";

const AuthBrandPanel = ({ title, subtitle, highlights }) => {
  return (
    <div className="col-lg-6 sf-auth-panel">
      <div className="sf-auth-glow"></div>

      <Link to="/" className="sf-auth-logo">
        <span className="sf-auth-logo-dot"></span>
        SocialFeed
      </Link>

      <div>
        <h1 className="sf-auth-panel-title">{title}</h1>
        <p className="sf-auth-panel-sub">{subtitle}</p>

        <ul className="sf-auth-highlights">
          {highlights.map((item) => (
            <li key={item}>
              <span className="sf-auth-check">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <p className="sf-auth-panel-footer">SOCIALFEED · REAL-TIME MESSAGING</p>
    </div>
  );
};

export default AuthBrandPanel;