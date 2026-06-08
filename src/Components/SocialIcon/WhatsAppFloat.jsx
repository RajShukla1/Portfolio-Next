"use client";
import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import "./SocialIcon.css";

function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float-btn"
      href="https://wa.me/917394082638"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}

export default WhatsAppFloat;
