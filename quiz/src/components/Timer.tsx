import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

interface TimerProps {
  initialTime?: number;
  onTimeUp?: () => void;
}

const Timer = ({ initialTime = 20, onTimeUp }: TimerProps) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    if (timeLeft === 0) {
      onTimeUp?.();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const percentage = (timeLeft / initialTime) * 100;
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getColor = () => {
    if (percentage > 50) return "hsl(var(--success))";
    if (percentage > 20) return "hsl(var(--primary))";
    return "hsl(var(--destructive))";
  };

  return (
    <div className="relative w-24 h-24">
      <svg
        className="transform -rotate-90"
        width="96"
        height="96"
        viewBox="0 0 96 96"
      >
        <circle
          cx="48"
          cy="48"
          r="45"
          stroke="currentColor"
          strokeWidth="6"
          fill="none"
          className="text-muted/30"
        />
        <circle
          cx="48"
          cy="48"
          r="45"
          stroke={getColor()}
          strokeWidth="6"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-linear"
          strokeLinecap="round"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <Clock className="w-5 h-5 text-muted-foreground mb-1" />
        <span className="text-xl font-bold">{timeLeft}s</span>
      </div>
    </div>
  );
};

export default Timer;
