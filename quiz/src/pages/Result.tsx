import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Home, RotateCcw } from "lucide-react";
import Navbar from "@/components/Navbar";
import axios from "axios";

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Get score, total and category dynamically from navigate state
  const { score = 0, total = 5, category = "General" } = location.state || {};

  const percentage = Math.round((score / total) * 100);

  // Get user info from token
  const token = localStorage?.getItem("token");
  const uid = token ? JSON.parse(token)?.email : "guest";
  const uName = token ? JSON.parse(token)?.name : "Guest";

  const [showConfetti, setShowConfetti] = useState(false);

  // Performance message based on percentage
  const getPerformanceMessage = () => {
    if (percentage >= 80) return { message: "Outstanding!", emoji: "🎉", color: "text-success" };
    if (percentage >= 60) return { message: "Great Job!", emoji: "👏", color: "text-primary" };
    if (percentage >= 40) return { message: "Good Effort!", emoji: "👍", color: "text-secondary" };
    return { message: "Keep Practicing!", emoji: "💪", color: "text-accent" };
  };
  const performance = getPerformanceMessage();

useEffect(() => {
  setShowConfetti(true);
  const timer = setTimeout(() => setShowConfetti(false), 5000);

  const wrong = total - score;

  // Current date & time
  const dateTime = new Date(); // This will store current date and time

  // Submit result dynamically to DB
  const submitResultToDB = async () => {
    try {
      await axios.post("http://localhost:5000/result", {
        uid,
        uName,
        score,
        total,
        wrong,
        percentage,
        category, // dynamic category
        timestamp: dateTime, // Add timestamp here
      });
      console.log(`Result for ${category} saved successfully in DB at ${dateTime}`);
    } catch (error) {
      console.error("Failed to save result:", error);
    }
  };

  submitResultToDB();

  return () => clearTimeout(timer);
}, [score, total, percentage, uid, uName, category]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-primary/10 relative overflow-hidden">
      <Navbar />

      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-${Math.random() * 20}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            >
              {["🎉", "⭐", "🎊", "✨", "🏆"][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <Card className="p-12 rounded-3xl bg-card/50 backdrop-blur-xl border-2 shadow-2xl text-center space-y-8">
            <div className="text-6xl mb-4">{performance.emoji}</div>
            <h1 className={`text-4xl font-bold ${performance.color}`}>
              {performance.message}
            </h1>

            {/* Score Circle */}
            <div className="relative w-48 h-48 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-2xl opacity-20 animate-pulse"></div>
              <div className="relative w-full h-full flex items-center justify-center">
                <svg className="transform -rotate-90 w-48 h-48">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    className="text-muted/30"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 88}`}
                    strokeDashoffset={`${2 * Math.PI * 88 * (1 - percentage / 100)}`}
                    className="transition-all duration-1000 ease-out"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" />
                      <stop offset="100%" stopColor="hsl(var(--accent))" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {percentage}%
                  </div>
                  <div className="text-sm text-muted-foreground">Accuracy</div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-success">{score}</div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-destructive">{total - score}</div>
                <div className="text-sm text-muted-foreground">Wrong</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">{total}</div>
                <div className="text-sm text-muted-foreground">Total</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">{total}</div>
                <div className="text-sm text-muted-foreground">Date & Time</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <Button
                size="lg"
                onClick={() => navigate("/quiz", { state: { category } })}
                className="flex-1 py-6 rounded-2xl text-lg"
              >
                <RotateCcw className="mr-2" />
                Retake {category} Quiz
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/Landing")}
                className="flex-1 py-6 rounded-2xl text-lg"
              >
                <Home className="mr-2" />
                Go Home
              </Button>
            </div>

            <Button
              variant="ghost"
              onClick={() => navigate("/leaderboard", { state: { category } })}
              className="w-full py-6 rounded-2xl text-lg"
            >
              <Trophy className="mr-2" />
              View {category} Leaderboard
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Result;
