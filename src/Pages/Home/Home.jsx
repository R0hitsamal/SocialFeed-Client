import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container">

          <Link className="navbar-brand fw-bold fs-3 text-primary" to="/">
            SocialFeed
          </Link>

          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#nav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="nav"
          >
            <ul className="navbar-nav ms-auto align-items-center">

              <li className="nav-item me-3">
                <Link className="nav-link" to="/login">
                  Login
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="btn btn-primary px-4 rounded"
                  to="/signup"
                >
                  Get Started
                </Link>
              </li>

            </ul>
          </div>

        </div>
      </nav>

      {/* Hero */}
      <section
        className="py-5"
        style={{
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          background:
            "linear-gradient(135deg,#EEF2FF,#F8FAFC)"
        }}
      >
        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <span className="badge bg-primary mb-3">
                Connect • Share • Inspire
              </span>

              <h1 className="display-3 fw-bold">
                Connect With Friends Around The World
              </h1>

              <p className="lead text-secondary my-4">
                Share photos, chat instantly, discover amazing people,
                and build meaningful communities on SocialFeed.
              </p>

              <div className="d-flex gap-3 flex-wrap">

                <Link
                  to="/signup"
                  className="btn btn-primary btn-lg px-5"
                >
                  Join Now
                </Link>

                <Link
                  to="/login"
                  className="btn btn-outline-dark btn-lg px-5"
                >
                  Login
                </Link>

              </div>

            </div>

            <div className="col-lg-6 text-center mt-5 mt-lg-0">

              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900"
                className="img-fluid rounded-4 shadow-lg"
                alt=""
              />

            </div>

          </div>

        </div>
      </section>

      {/* Features */}

      <section className="py-5 bg-white">

        <div className="container">

          <div className="text-center mb-5">
            <h2 className="fw-bold">
              Why Choose SocialFeed?
            </h2>

            <p className="text-muted">
              Everything you need to stay connected.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="card border-0 shadow h-100 p-4 text-center">

                <i className="bi bi-chat-dots-fill display-4 text-primary"></i>

                <h4 className="mt-3">
                  Instant Chat
                </h4>

                <p className="text-muted">
                  Send messages in real-time with your friends.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="card border-0 shadow h-100 p-4 text-center">

                <i className="bi bi-camera-fill display-4 text-danger"></i>

                <h4 className="mt-3">
                  Share Memories
                </h4>

                <p className="text-muted">
                  Upload photos and videos instantly.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="card border-0 shadow h-100 p-4 text-center">

                <i className="bi bi-people-fill display-4 text-success"></i>

                <h4 className="mt-3">
                  Build Community
                </h4>

                <p className="text-muted">
                  Follow people and grow your network.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Stats */}

      <section className="bg-primary text-white py-5">

        <div className="container">

          <div className="row text-center">

            <div className="col-md-3">
              <h1>50K+</h1>
              <p>Users</p>
            </div>

            <div className="col-md-3">
              <h1>1M+</h1>
              <p>Posts</p>
            </div>

            <div className="col-md-3">
              <h1>120+</h1>
              <p>Countries</p>
            </div>

            <div className="col-md-3">
              <h1>24/7</h1>
              <p>Support</p>
            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-5">

        <div className="container text-center">

          <h2 className="fw-bold">
            Ready to Join?
          </h2>

          <p className="text-muted">
            Create your free account today.
          </p>

          <Link
            className="btn btn-primary btn-lg px-5"
            to="/signup"
          >
            Create Free Account
          </Link>

        </div>

      </section>
    </>
  );
};

export default HomePage;