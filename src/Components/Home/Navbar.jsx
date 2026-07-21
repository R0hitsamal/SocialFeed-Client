import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sf-nav">
      <div className="container d-flex align-items-center justify-content-between">
        <Link className="sf-logo" to="/">
          <span className="sf-logo-dot"></span>
          SocialFeed
        </Link>

        <div className="d-none d-md-flex align-items-center gap-4">
          <Link className="sf-nav-link" to="/login">
            Log in
          </Link>
          <Link className="sf-btn-solid" to="/signup">
            Get started
          </Link>
        </div>

        <Link className="sf-btn-ghost d-md-none" to="/login">
          Log in
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;