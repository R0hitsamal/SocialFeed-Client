import { useMemo, useState } from "react";
import ChatListItem from "./ChatListItem";
import { formatTime } from "./Avatarutils";

const ChatSidebar = ({
  chats,
  currUser,
  selectedChatId,
  onSelectChat,
  onAddClick,
  className = "",
}) => {
  const [search, setSearch] = useState("");

  const visibleChats = useMemo(() => {
    if (!search.trim()) return chats;
    return chats.filter((chat) => {
      const otherUser = chat.participants.find((p) => p._id !== currUser._id);
      return otherUser?.name?.toLowerCase().includes(search.toLowerCase());
    });
  }, [chats, search, currUser]);

  return (
    <div className={`wa-sidebar ${className}`}>
      <div className="wa-sidebar-header">
        <h1 className="wa-sidebar-title">Chats</h1>
        <button
          className="wa-add-btn"
          onClick={onAddClick}
          title="Start a new chat"
        >
          +
        </button>
      </div>

      <div className="wa-search-wrap">
        <input
          className="wa-search-input"
          placeholder="Search or start a new chat"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="wa-chat-list">
        {visibleChats.length === 0 && (
          <div className="wa-empty-list">No chats found</div>
        )}

        {visibleChats.map((chat) => {
          const otherUser = chat.participants.find(
            (p) => p._id !== currUser._id,
          );
          const lastMsg = chat.lastMessage;
          return (
            <ChatListItem
              key={chat._id}
              name={otherUser?.name || "Unknown"}
              lastMessage={lastMsg?.text}
              time={formatTime(lastMsg?.createdAt)}
              isActive={selectedChatId === chat._id}
              onClick={() => onSelectChat(chat, otherUser)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ChatSidebar;
