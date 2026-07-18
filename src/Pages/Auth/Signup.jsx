import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/signup",
        data,
      );
      localStorage.setItem("userInfo", JSON.stringify(res.data.data))
      alert(res.data.message);
      setData({
        name: "",
        email: "",
        password: "",
      });
      navigate("/chat");
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      className="container-fluid vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: "linear-gradient(135deg,#EEF2FF,#F8FAFC)",
      }}
    >
      <div className="row w-100 justify-content-center">
        <div className="col-lg-4 col-md-6 col-sm-10">
          <div className="card shadow-lg border-0 rounded-4 p-4">
            <div className="text-center mb-4">
              <i className="bi bi-people-fill fs-1 text-primary"></i>

              <h2 className="fw-bold mt-2">Create Account</h2>

              <p className="text-muted">Join SocialFeed today</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Full Name</label>

                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Rohit Kumar"
                    value={data.name}
                    onChange={(e) =>
                      setData({
                        ...data,
                        name: e.target.value,
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>

                <div className="input-group">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="you@gmail.com"
                    value={data.email}
                    onChange={(e) =>
                      setData({
                        ...data,
                        email: e.target.value,
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Password</label>

                <div className="input-group">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Password"
                    value={data.password}
                    onChange={(e) =>
                      setData({
                        ...data,
                        password: e.target.value,
                      })
                    }
                    required
                  />
                </div>
              </div>

              <button className="btn btn-success w-100 py-2 fw-semibold">
                Create Account
              </button>
            </form>

            <p className="text-center mt-4 mb-0">
              Already have an account?{" "}
              <a href="/login" className="text-decoration-none">
                Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
