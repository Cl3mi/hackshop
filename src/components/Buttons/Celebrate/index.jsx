import React from 'react';
import './style.scss'; // Ensure this is the correct path
import confetti from 'canvas-confetti';

export default function Celebrate ({ message }) {
  const handleClick = (event) => {
    const buttonRect = event.target.getBoundingClientRect();

    confetti({
      particleCount: 100,
      spread: 70,
      origin: {
        x: (buttonRect.left + buttonRect.width / 2) / window.innerWidth,  
        y: (buttonRect.top + buttonRect.height / 2) / window.innerHeight, 
      },
    });

    event.target.style.transform = 'scale(0.95)';
    setTimeout(() => {
      event.target.style.transform = 'scale(1)';
    }, 100);
  };

  return (
    <div className="cont">
      <button id="celebrateBtn" className="celebrate-btn" onClick={handleClick}>
      {message && <p>{message}</p>}
      </button>
    </div>
  );
};
