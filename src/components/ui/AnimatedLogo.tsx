'use client';

import React, { useState, useEffect } from 'react';

export function AnimatedLogo() {
  const fullText = "Ai App Generator";
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    // 1. Typing forward
    if (!isDeleting && displayText !== fullText) {
      timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length + 1));
      }, 100); // Typing speed
    } 
    // 2. Pause at the end before erasing
    else if (!isDeleting && displayText === fullText) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 3000); // 3-second pause so the user can read it
    } 
    // 3. Erasing backward
    else if (isDeleting && displayText !== "") {
      timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length - 1));
      }, 50); // Erasing speed (usually faster than typing)
    } 
    // 4. Pause before typing again
    else if (isDeleting && displayText === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
      }, 500); // Short half-second pause before starting over
    }

    // Cleanup function to prevent memory leaks
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting]);

  return (
    <div className="flex items-center gap-2">
      <div className="w-6 h-6 bg-blue-600 rounded-sm flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-sm">
        Ai
      </div>
      <span className="font-bold text-lg tracking-tight flex items-center min-w-[160px]">
        {displayText}
        {/* The cursor now blinks permanently */}
        <span className="inline-block w-1.5 h-5 bg-blue-600 ml-0.5 animate-pulse rounded-sm"></span>
      </span>
    </div>
  );
}