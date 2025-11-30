import { useLocation, useNavigate } from "react-router-dom";
import { Brain, Trophy, Clock, Zap, Table } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

import { Code2, FileCode, FileJson, Database } from "lucide-react";

const categories = [
  { name: "HTML", icon: <FileCode className="w-6 h-6" />, color: "from-primary to-accent" },

  { name: "CSS", icon: <Code2 className="w-6 h-6" />, color: "from-secondary to-primary" },

  { name: "JavaScript", icon: <FileJson className="w-6 h-6" />, color: "from-accent to-secondary" },

  { name: "SQL", icon: <Database className="w-6 h-6" />, color: "from-success to-primary" },
];


// const categories = [
//   { name: "html", icon: "🔬", color: "from-primary to-accent" },
//   { name: "css", icon: "📚", color: "from-secondary to-primary" },
//   { name: "javascript", icon: "💻", color: "from-accent to-secondary" },
//   { name: "sql", icon: "⚽", color: "from-success to-primary" },
// ];

const features = [
  { icon: Brain, title: "Smart Questions", description: "AI-powered adaptive difficulty" },
  { icon: Trophy, title: "Leaderboard", description: "Compete with friends globally" },
  { icon: Clock, title: "Timed Challenge", description: "Race against the clock" },
  { icon: Zap, title: "Instant Results", description: "Get feedback immediately" },
];

const Landing = () => {
  const navigate = useNavigate();


    // const location = useLocation();
    // const user = location?.state?.user// get user data from navigate state


 const token = localStorage?.getItem('token')
const username = JSON?.parse(token).name;



  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10">
      <Navbar />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent leading-tight">
         {username}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Challenge yourself with engaging quizzes across multiple categories. 
              Compete with friends and climb the leaderboard!
            </p>
            <div className="flex gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all"
                onClick={() => navigate("/quiz")}
              >
                Start Quiz
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-6 rounded-3xl"
                onClick={() => navigate("/leaderboard")}
              >
                View Leaderboard
              </Button>
            </div>
          </div>
          
          <div className="flex-1 relative">
            <div className="relative w-full max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <div className="relative bg-card/50 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-border/50">
                <div className="text-8xl text-center mb-4">🎯</div>
                <div className="space-y-3">
                  <div className="h-3 bg-primary/20 rounded-full animate-pulse"></div>
                  <div className="h-3 bg-secondary/20 rounded-full animate-pulse delay-100"></div>
                  <div className="h-3 bg-accent/20 rounded-full animate-pulse delay-200"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>




      {/* Categories Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">Choose Your Category</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="group cursor-pointer p-8 rounded-3xl border-2 hover:border-primary transition-all hover:shadow-xl hover:-translate-y-2 bg-card/50 backdrop-blur-sm"
              onClick={() => navigate(`/quiz?category=${category.name.toLowerCase()}`)}
            >
              <div className={`text-6xl mb-4 transform group-hover:scale-110 transition-transform`}>
                {category.icon}
              </div>
              <h3 className="text-xl font-semibold">{category.name}</h3>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      {/* <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="p-6 rounded-3xl bg-card/50 backdrop-blur-sm border-border/50">
              <feature.icon className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section> */}
    </div>
  );
};

export default Landing;
