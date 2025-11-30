import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Medal, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Trophy className="w-6 h-6 text-yellow-500" />;
    case 2:
      return <Medal className="w-6 h-6 text-gray-400" />;
    case 3:
      return <Award className="w-6 h-6 text-amber-700" />;
    default:
      return (
        <span className="text-xl font-bold text-muted-foreground">#{rank}</span>
      );
  }
};

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [userResults, setUserResults] = useState([]);
  const [userEmail, setUserEmail] = useState("");

  // Get user email
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const parsed = JSON.parse(token);
      setUserEmail(parsed.email);
    }
  }, []);

  // Fetch leaderboard
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/getresult");
        const data = res.data;

        // Sort by score
        data.sort((a, b) => b.score - a.score);

        // Add rank and other fields
        const ranked = data.map((e, i) => ({
          ...e,
          rank: i + 1,
          name: e.uid.split("@")[0],
          avatar: "",
          time: e.percentage + "%",
          isCurrentUser: e.uid === userEmail,
        }));

        setLeaderboard(ranked);

        // Filter only logged-in user's results
        const myResults = data.filter((e) => e.uid === userEmail);
        setUserResults(myResults);
      } catch (err) {
        console.log(err);
      }
    };

    if (userEmail) fetchData();
  }, [userEmail]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      <Navbar />

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Leaderboard
            </h1>
            {/* <p className="text-xl text-muted-foreground">
              Top performers this week
            </p> */}
          </div>


       {/* ----------------------- Main Leaderboard (existing UI) ----------------------- */}
          {
          // leaderboard.length >= 3 && (
          //   <div className="grid grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto">
          //     {/* Top 3 Podium */}
          //     {[1, 0, 2].map((i) => (
          //       <div
          //         key={leaderboard[i]._id}
          //         className="flex flex-col items-center"
          //       >
          //         <Card
          //           className={`p-6 rounded-3xl ${
          //             i === 0
          //               ? "bg-gradient-to-br from-yellow-400/20 to-amber-500/20 border-2 border-yellow-500/50 shadow-xl"
          //               : "bg-card/50 backdrop-blur-sm border-2 shadow-lg"
          //           } text-center w-full`}
          //         >
          //           <Avatar
          //             className={`${
          //               i === 0
          //                 ? "w-24 h-24 ring-4 ring-yellow-500/50"
          //                 : "w-20 h-20 ring-4 ring-gray-400/50"
          //             } mx-auto`}
          //           >
          //             <AvatarFallback>{leaderboard[i].name[0]}</AvatarFallback>
          //           </Avatar>
          //           <h3
          //             className={`font-bold ${i === 0 ? "text-xl" : "text-lg"}`}
          //           >
          //             {leaderboard[i].name}
          //           </h3>
          //           <p
          //             className={`font-bold mt-2 ${
          //               i === 0
          //                 ? "text-4xl text-yellow-500"
          //                 : "text-3xl text-gray-400"
          //             }`}
          //           >
          //             {leaderboard[i].score}
          //           </p>
          //           <p className="text-sm text-muted-foreground">
          //             {leaderboard[i].time}
          //           </p>
          //         </Card>
          //       </div>
          //     ))}
          //   </div>
          // )
          }

          {/* ----------------------- User Results Table ----------------------- */}
          {
          
          userResults.length > 0 ? (
            <Card className="mb-12 p-6 rounded-3xl bg-card/50 backdrop-blur-sm border-2 shadow-lg">
              <h2 className="text-2xl font-bold mb-4 text-center">
                Hi Your Results
              </h2>
              <div className="overflow-x-auto">
                <table className="min-w-full table-auto border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border px-4 py-2">#</th>
                    
                      <th className="border px-4 py-2">Category</th>
                      <th className="border px-4 py-2">Score</th>
                      <th className="border px-4 py-2">Total</th>
                      <th className="border px-4 py-2">Percentage</th>
                      <th className="border px-4 py-2">Wrong</th>
                        <th className="border px-4 py-2">Date & Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userResults.map((r, i) => (
                      <tr key={r._id} className="text-center">
                        <td className="border px-4 py-2">{i + 1}</td>
                    
                        <td className="border px-4 py-2">{r.category}</td>

                        <td className="border px-4 py-2">{r.score}</td>
                        <td className="border px-4 py-2">{r.total}</td>
                        <td className="border px-4 py-2">{r.percentage}%</td>
                        <td className="border px-4 py-2">{r.wrong}</td>
                                <td className="border px-4 py-2">{r.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          ) :
          <h2>No Data present</h2>
          
          }

   

   
        
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
