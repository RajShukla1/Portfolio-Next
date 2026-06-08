"use client";
import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import "./SocialIcon.css";

function FixSocialIcon() {
  return (
    <div className="fix-social-icon">
      <ul>
        <li className="item">
          <a href="https://www.linkedin.com/in/rajshukla18/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
        </li>
        <li className="item">
          <a href="https://github.com/RajShukla1" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
        </li>
      </ul>
    </div>
  );
}

export default FixSocialIcon;
