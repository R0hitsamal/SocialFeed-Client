import { useEffect, useState } from "react";
import axios from "axios";
import AddChatModal from "../../Components/Modals/AddChatModal";
import ChatSidebar from "../../Components/Chat/ChatSidebar";
import ChatWindow from "../../Components/Chat/ChatWindow";
import EmptyChat from "../../Components/Chat/EmptyChat";
import { getAuthConfig } from "../../configs/authConfig";
// import "../../Components/Chat/chat.css";

const Chat = () => {
  const [selectedUser, setSelectedUser] = useState();
  const [showChat, setShowChat] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState();
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const currUser = JSON.parse(localStorage.getItem("userInfo"));

  async function getChats() {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/chat/",
        getAuthConfig(),
      );
      setChats(res.data.data);
    } catch (error) {
      console.log(error.message);
    }
  }

  async function getMsg(chatId) {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/message/${chatId}`,
        getAuthConfig(),
      );
      setMessages(res.data.data);
    } catch (error) {
      console.log(error.message);
    }
  }

  const handleSelectChat = (chat, otherUser) => {
    setSelectedChat(chat._id);
    setSelectedUser(otherUser);
    setShowChat(true);
    getMsg(chat._id);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!selectedChat) {
      alert("Please select a chat first");
      return;
    }
    if (!messageText.trim()) return;

    try {
      const body = {
        text: messageText,
        receiver: selectedUser._id,
      };
      await axios.post(
        `http://localhost:5000/api/message/${selectedChat}`,
        body,
        getAuthConfig(),
      );
      setMessageText("");
      getMsg(selectedChat);
      getChats();
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getChats();
  }, []);

  return (
    <div className="wa-app">
      <div className="row g-0 h-100">
        <div
          className={`col-md-4 col-lg-3 p-0 h-100 ${
            showChat ? "d-none d-md-block" : ""
          }`}
        >
          <ChatSidebar
            chats={chats}
            currUser={currUser}
            selectedChatId={selectedChat}
            onSelectChat={handleSelectChat}
            onAddClick={() => setAddModal(true)}
          />
        </div>

        <div
          className={`col-md-8 col-lg-9 p-0 h-100 ${
            !showChat ? "d-none d-md-block" : ""
          }`}
        >
          {!selectedUser ? (
            <EmptyChat />
          ) : (
            <ChatWindow
              otherUser={selectedUser}
              messages={messages}
              currUserId={currUser._id}
              inputValue={messageText}
              onInputChange={setMessageText}
              onSend={handleSend}
              onBack={() => setShowChat(false)}
              isOtherUserTyping="true"
            />
          )}
        </div>
      </div>

      {addModal && <AddChatModal onClose={() => setAddModal(false)} />}
    </div>
  );
};

export default Chat;