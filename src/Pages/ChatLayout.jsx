import React, { useState } from "react";
import InboxList from "./InboxList";
import Messages from "./Messages";
import "./ChatLayout.css";

const ChatLayout = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="chat-layout">
      <div className="chat-sidebar">
        <InboxList onSelectUser={setSelectedUser} selectedUser={selectedUser} />
      </div>

      <div className="chat-main">
        <Messages receiverId={selectedUser?._id} />
      </div>
    </div>
  );
};

export default ChatLayout;
