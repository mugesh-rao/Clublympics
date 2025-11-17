import { useEffect, useState } from "react";
import { Logo3d } from "../../asset";

interface LoaderProps {
  onComplete?: () => void;
  duration?: number; // Total duration in milliseconds
}

export const Loader = ({ onComplete, duration = 4000 }: LoaderProps): JSX.Element => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"floating" | "reveal" | "complete">("floating");

  useEffect(() => {
    // Progress bar animation (0-100% over duration)
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + (100 / (duration / 16)); // 60fps updates
        if (newProgress >= 100) {
          clearInterval(progressInterval);
          // Start reveal animation when progress reaches 100%
          setPhase("reveal");
          return 100;
        }
        return newProgress;
      });
    }, 16);

    // Complete after reveal animation finishes (reveal takes ~1200ms)
    const revealDuration = 1200;
    const completeTimer = setTimeout(() => {
      setPhase("complete");
      onComplete?.();
    }, duration + revealDuration);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(completeTimer);
    };
  }, [duration, onComplete]);

  if (phase === "complete") {
    return <></>;
  }

  return (
    <div 
      className={`fixed inset-0 z-[9999] bg-black overflow-hidden ${
        phase === "reveal" ? "loader-reveal-mask" : ""
      }`}
    >
      {/* Progress Bar */}
      <div className="absolute bottom-5 left-0 right-0 px-4 md:px-8">
        <div className="h-1 bg-gray-900 rounded-full overflow-hidden max-w-4xl mx-auto">
          <div
            className="h-full bg-[#ff7a00] rounded-full transition-all duration-75 ease-out"
            style={{
              width: `${progress}%`,
              boxShadow: "0 0 10px rgba(255, 122, 0, 0.5), 0 0 20px rgba(255, 122, 0, 0.3)",
            }}
          />
        </div>
      </div>

      {/* Center Logo Container - Floating while progress fills */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`loader-logo-container ${
            phase === "floating" ? "loader-logo-3d" : ""
          } ${phase === "reveal" ? "loader-logo-zoom-out" : ""}`}
        >
          <img
            src={Logo3d}
            alt="Clublympics Logo"
            className="loader-logo-image"
          />
        </div>
      </div>
    </div>
  );
};

