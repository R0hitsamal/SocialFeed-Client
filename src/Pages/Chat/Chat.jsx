import { useEffect, useState } from "react";
import AddChatModal from "../../Components/Modals/AddChatModal";
import axios from "axios";
import { getAuthConfig } from "../../configs/authConfig";
const users = [
  { id: 1, name: "Rohit" },
  { id: 2, name: "John" },
  { id: 3, name: "Alice" },
  { id: 4, name: "Sam" },
];

const Chat = () => {
  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [showChat, setShowChat] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const [chats, setChats] = useState([]);
  const currUser = JSON.parse(localStorage.getItem("userInfo"));

  async function getChats() {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/chat/",
        getAuthConfig(),
      );
      console.log(res.data.data[1]);
      setChats(res.data.data);
    } catch (error) {
      console.log(error.message);
    }
  }
  useEffect(() => {
    getChats();
  }, []);
  return (
    <div className="container-fluid">
      <div className="row vh-100">
        {/* Sidebar */}

        <div
          className={`col-md-4 col-lg-3 border-end p-0 ${
            showChat ? "d-none d-md-block" : ""
          }`}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
            className="p-3 border-bottom"
          >
            <h4>Chats</h4>
            <span
              style={{ cursor: "pointer" }}
              onClick={() => setAddModal(true)}
            >
              Add
            </span>
          </div>
          {addModal && <AddChatModal onClose={() => setAddModal(false)} />}

          {chats.map((chat) => {
            const otherUser = chat.participants.find(
              (participant) => participant._id !== currUser._id,
            );

            return (
              <div
                key={chat._id}
                className="p-3 border-bottom"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setSelectedUser(otherUser);
                  setShowChat(true);
                }}
              >
                <strong>{otherUser?.name}</strong>
              </div>
            );
          })}
        </div>

        {/* Chat */}

        <div
          className={`col-md-8 col-lg-9 p-0 ${
            !showChat ? "d-none d-md-flex" : "d-flex"
          } flex-column`}
        >
          <div className="border-bottom p-3 d-flex align-items-center">
            <button
              className="btn btn-light d-md-none me-3"
              onClick={() => setShowChat(false)}
            >
              ←
            </button>

            <h5 className="mb-0">{selectedUser.name}</h5>
          </div>

          <div className="flex-grow-1 p-3" style={{ background: "#f8f9fa" }}>
            <p>Hello 👋</p>
            <p>How are you?</p>
            <p>I'm fine.</p>
          </div>

          <div className="p-3 border-top">
            <div className="input-group">
              <input className="form-control" placeholder="Type a message..." />
              <button className="btn btn-primary">Send</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
