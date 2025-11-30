import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import { Moon, Sun, Trophy, Home as HomeIcon } from "lucide-react";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();


 const token = localStorage?.getItem('token')
const username = JSON?.parse(token).name;
  
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const userData = user; // ⭐ ALWAYS use localStorage user, NOT navigate state

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="border-b border-border/50 bg-card/30 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to='/Landing' className="flex items-center gap-2">
            <div className="text-3xl">🎯</div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              QuizMaster
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => navigate("/Landing")} className="rounded-full">
              <HomeIcon className="h-4 w-4 mr-2" />
              Home
            </Button>

            <Button variant="ghost" size="sm" onClick={() => navigate("/leaderboard")} className="rounded-full">
              <Trophy className="h-4 w-4 mr-2" />
              Leaderboard
            </Button>

            <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full">
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            {token && 
              <Button size="sm" onClick={logout}  className="rounded-full">
                Sign Out
              </Button>
}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
