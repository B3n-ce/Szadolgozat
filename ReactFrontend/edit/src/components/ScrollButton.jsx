import React, { useEffect, useState } from "react";

export default function ScrollButton() {
  const [showTop, setShowTop] = useState(false);
  const [showBottom, setShowBottom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      setShowTop(scrollY > 200);
      setShowBottom(scrollY < maxScroll - 200);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollToBottom = () =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });

  return (
    <div className="scroll-buttons">
      {showTop && (
        <button type="button" className="scroll-btn" onClick={scrollToTop}>
          ⬆ Top
        </button>
      )}
      {showBottom && (
        <button type="button" className="scroll-btn" onClick={scrollToBottom}>
          ⬇ Bottom
        </button>
      )}
    </div>
  );
}