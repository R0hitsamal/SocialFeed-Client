import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import AuthBrandPanel from "../../Components/Auth/Authbrandpanel";
import AuthField from "../../Components/Auth/Authfield";
// import "../../Components/Auth/auth.css";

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
      localStorage.setItem("userInfo", JSON.stringify(res.data.data));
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
    <div className="sf-auth">
      <div className="row g-0 sf-auth-row">
        <AuthBrandPanel
          title="Your people are already here."
          subtitle="Create an account and start a conversation in seconds — no waiting, no setup, just hello."
          highlights={[
            "Free to join, always",
            "Group chats in one tap",
            "Your data, kept private",
          ]}
        />

        <div className="col-lg-6 sf-auth-form-side">
          <div className="sf-auth-card">
            <span className="sf-auth-eyebrow">Join SocialFeed</span>
            <h2>Create your account</h2>
            <p className="sf-auth-lead">
              It takes less than a minute to get started.
            </p>

            <form onSubmit={handleSubmit}>
              <AuthField
                label="Full name"
                placeholder="Rohit Kumar"
                value={data.name}
                onChange={(e) => setData({ ...data, name: e.target.value })}
                required
              />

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
                Create account
              </button>
            </form>

            <p className="sf-auth-switch">
              Already have an account? <Link to="/login">Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;