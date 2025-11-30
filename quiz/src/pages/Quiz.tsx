import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Timer from "@/components/Timer";
import Navbar from "@/components/Navbar";
import { questionsData } from "./questionsData";


const Quiz = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") || "html";

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [timeUp, setTimeUp] = useState(false);

  useEffect(() => {
    setQuestions(questionsData[category]);
  }, [category]);

  if (questions.length === 0) return <p>Loading...</p>;

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleNext = () => {
    if (selectedAnswer === question.correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      navigate("/result", {
        state: {
          score: selectedAnswer === question.correctAnswer ? score + 1 : score,
          total: questions.length,
          category,
        },
      });
    }
  };

  const handleTimeUp = () => {
    setTimeUp(true);
    setTimeout(() => {
      navigate("/result", { state: { score, total: questions.length } });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/5 to-primary/10">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-center text-3xl font-bold capitalize mb-4">
          {category} Quiz
        </h2>
        
        {/* Timer & Progress */}
        <div className="mb-8 space-y-4">
          <div className="flex justify-between">
            <p>Question {currentQuestion + 1} of {questions.length}</p>
            <Timer onTimeUp={handleTimeUp} />
          </div>
          <Progress value={progress} />
        </div>

        {/* Question Card */}
        <Card className="p-8 rounded-3xl">
          <h2 className="text-2xl font-bold mb-6">{question.question}</h2>

          <div className="space-y-4">
            {question.options.map((opt, index) => (
              <button
                key={index}
                onClick={() => setSelectedAnswer(opt)}
                className={`w-full p-4 rounded-xl border 
                  ${selectedAnswer === opt ? "bg-primary text-white" : "bg-muted"}
                `}
              >
                {opt}
              </button>
            ))}
          </div>
        </Card>

        {/* Next Button */}
        <div className="flex justify-end mt-6">
          <Button onClick={handleNext} disabled={!selectedAnswer}>
            {currentQuestion + 1 === questions.length ? "Finish" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
