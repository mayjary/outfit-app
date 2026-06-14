import { useRef, useEffect, useState } from "react";

interface BottomNavProps {
  currentPage: "home" | "tops" | "bottoms";
  onNavigate: (page: "home" | "tops" | "bottoms") => void;
}

export function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  const homeRef = useRef<HTMLButtonElement>(null);
  const topsRef = useRef<HTMLButtonElement>(null);
  const bottomsRef = useRef<HTMLButtonElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    const updateIndicator = () => {
      let activeButton: HTMLButtonElement | null = null;
      
      if (currentPage === "home") {
        activeButton = homeRef.current;
      } else if (currentPage === "tops") {
        activeButton = topsRef.current;
      } else if (currentPage === "bottoms") {
        activeButton = bottomsRef.current;
      }

      if (activeButton && indicatorRef.current) {
        const nav = activeButton.closest('.bottom-nav');
        if (nav) {
          const navRect = nav.getBoundingClientRect();
          const buttonRect = activeButton.getBoundingClientRect();
          
          const left = buttonRect.left - navRect.left;
          const width = buttonRect.width;
          
          setIndicatorStyle({
            left: `${left}px`,
            width: `${width}px`,
          });
        }
      }
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [currentPage]);

  return (
    <div className="bottom-nav">
      <div ref={indicatorRef} className="nav-indicator" style={indicatorStyle} />
      <button
        ref={homeRef}
        className={`nav-icon-button ${currentPage === "home" ? "active" : ""}`}
        onClick={() => onNavigate("home")}
        aria-label="Home"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 22V12H15V22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="nav-label">Home</span>
      </button>
      <button
        ref={topsRef}
        className={`nav-icon-button ${currentPage === "tops" ? "active" : ""}`}
        onClick={() => onNavigate("tops")}
        aria-label="Tops"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 3H18C19.1046 3 20 3.89543 20 5V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V5C4 3.89543 4.89543 3 6 3Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 8H20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 3V8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 3V8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="nav-label">Tops</span>
      </button>
      <button
        ref={bottomsRef}
        className={`nav-icon-button ${currentPage === "bottoms" ? "active" : ""}`}
        onClick={() => onNavigate("bottoms")}
        aria-label="Bottoms"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 3H18C19.1046 3 20 3.89543 20 5V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V5C4 3.89543 4.89543 3 6 3Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 12H20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 3V12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 3V12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="nav-label">Bottoms</span>
      </button>
    </div>
  );
}

