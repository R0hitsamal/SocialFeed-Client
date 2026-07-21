import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import AuthBrandPanel from "../../Components/Auth/Authbrandpanel";
import AuthField from "../../Components/Auth/Authfield";
// import "../../Components/Auth/auth.css";

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/login",
        data,
      );
      localStorage.setItem("userInfo", JSON.stringify(res.data.data));
      alert(res.data.message);
      setData({
        email: "",
        password: "",
      });
      navigate("/chat");
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="sf-auth">
      <div className="row g-0 sf-auth-row">
        <AuthBrandPanel
          title="Every conversation starts with hello."
          subtitle="Log back in to pick up right where you left off — every chat, every photo, every reply waiting for you."
          highlights={[
            "Messages delivered instantly",
            "Read receipts, always accurate",
            "Your chats, synced everywhere",
          ]}
        />

        <div className="col-lg-6 sf-auth-form-side">
          <div className="sf-auth-card">
            <span className="sf-auth-eyebrow">Welcome back</span>
            <h2>Log in to SocialFeed</h2>
            <p className="sf-auth-lead">
              Enter your details to continue your conversations.
            </p>

            <form onSubmit={handleSubmit}>
              <AuthField
                label="Email"
                type="email"
                placeholder="you@gmail.com"
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
                required
              />

              <AuthField
                label="Password"
                type="password"
                placeholder="Password"
                value={data.password}
                onChange={(e) =>
                  setData({ ...data, password: e.target.value })
                }
                required
              />

              <button type="submit" className="sf-auth-submit">
                Log in
              </button>
            </form>

            <p className="sf-auth-switch">
              Don't have an account? <Link to="/signup">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;