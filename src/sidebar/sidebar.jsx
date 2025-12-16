import React from "react";
import menu_icon from "../assets/menu_icon.png";
import plus_icon from "../assets/plus_icon.png";
import message_icon from "../assets/message_icon.png";
import question_icon from "../assets/question_icon.png";
import history_icon from "../assets/history_icon.png";
import setting_icon from "../assets/setting_icon.png";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="top">
        <img className="menu" src={menu_icon} alt="" />

        <div className="new-chat">
          <img src={plus_icon} alt="" />
          <p className="">New-Chat</p>
        </div>

        <div className="recent">
          <p className="recent-title">Recent</p>

          <div className="recent-entry">
            <img src={message_icon} alt="" />
            <p className="chat recent">What is react js ...</p>
          </div>
        </div>
      </div>

      <div className="bottom">
        <div className="bottom-item recent-entry">
          <img src={question_icon} alt="" />
          <p>Help</p>
        </div>
        <div className="bottom-item recent-entry">
          <img src={history_icon} alt="" />
          <p>Activity</p>
        </div>
        <div className="bottom-item recent-entry">
          <img src={setting_icon} alt="" />
          <p>Settings</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
