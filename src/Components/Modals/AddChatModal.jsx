import axios from "axios";
import React, { useEffect, useState } from "react";
import { getAuthConfig } from "../../configs/authConfig";
function UserCard({ name, email }) {
  return (
    <>
      <div
        style={{
          border: "1px solid",
          maxWidth: "420px",
          borderRadius: "4px",
          background: "#ecf1f5",
          padding: "2px 5px",
          display: "flex",
          flexDirection: "column",
          gap: 0,
          marginBlock: "6px",
        }}
      >
        <span style={{ fontSize: "15px" }}>{name}</span>
        <span style={{ fontSize: "14px" }}>{email}</span>
      </div>
    </>
  );
}



const AddChatModal = ({ onClose }) => {
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);
  const [chatBtn, setChatBtn] = useState(true);
  async function getUser() {
    if (search != "") {
      const res = await axios.post(
        "http://localhost:5000/api/user/",
        {
          search,
        },
        getAuthConfig(),
      );
      setData(res.data.data);
    } else {
      setData([]);
    }
  }

  useEffect(() => {
    getUser();
  }, [search]);

  const handleStartChat = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/chat/new",
      {
        data: data[0]._id,
      },
      getAuthConfig(),
    );
    console.log(res.data);
    if (res.data.message === "Chat already exist") {
      alert("Chat already exist. can't create a new chat");
    } else {
      onClose();
    }
  };
  return (
    <>
      <div
        className="position-fixed top-0 start-0 w-100 h-100"
        style={{
          background: "rgba(0,0,0,0.5)",
          zIndex: 1050,
        }}
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div
        className="position-fixed top-50 start-50 translate-middle"
        style={{
          zIndex: 1051,
          width: "95%",
          maxWidth: "420px",
        }}
      >
        <div className="card border-0 shadow-lg rounded-4">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="mb-0">Start New Chat</h4>

              <button className="btn-close" onClick={onClose}></button>
            </div>

            <p style={{ fontSize: "16px" }} className="text-muted">
              Search your friend's Email or Name to start chatting.
            </p>

            <div className="mb-3">
              <label className="form-label fw-semibold">Search User</label>

              <input
                type="email"
                className="form-control"
                placeholder="friend@gmail.com"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            {data.map((d) => {
              return (
                <div
                  key={d._id}
                  onClick={() => {
                    {
                      setSearch(d.email);
                      setChatBtn(false);
                    }
                  }}
                  style={{ maxWidth: "420px" }}
                >
                  <UserCard name={d.name} email={d.email} />
                </div>
              );
            })}
            <div className="d-flex justify-content-end gap-2">
              <button className="btn btn-light" onClick={onClose}>
                Cancel
              </button>

              <button
                className="btn btn-success"
                disabled={chatBtn}
                onClick={handleStartChat}
              >
                Start Chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddChatModal;
