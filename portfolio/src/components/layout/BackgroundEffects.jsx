import React, { useEffect } from "react";
import "../../styles/effects.css";

const BackgroundEffects = () => {

  useEffect(() => {
    const createBubble = () => {
      const bubble = document.createElement("div");
      bubble.className = "bubble";

      bubble.style.left = Math.random() * 100 + "vw";
      bubble.style.animationDuration = Math.random() * 10 + 5 + "s";

      document.body.appendChild(bubble);

      setTimeout(() => {
        bubble.remove();
      }, 15000);
    };

    const interval = setInterval(createBubble, 800);

    return () => clearInterval(interval);
  }, []);

  return <div className="animated-bg"></div>;
};

export default BackgroundEffects;
