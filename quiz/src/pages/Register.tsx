import { useState } from "react";
import { User, Mail, Lock } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async () => {

    // ⛔ REQUIRED FIELD VALIDATION (Only this part added)
    if (!name.trim() || !email.trim() || !password.trim()) {
      setPopupMessage("All fields are required!");
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 2000);
      return;
    }
    // ⛔ VALIDATION END

    const data = { name, email, password };

    try {
      const response = await axios.post("http://localhost:5000/register", data);

      setPopupMessage(response.data || "Registered Successfully!");
      setShowPopup(true);

      setTimeout(() => {
        setShowPopup(false);
        navigate("/");
      }, 1500);

    } catch (error) {
      const msg = error.response?.data || "Something went wrong!";
      setPopupMessage(msg);
      setShowPopup(true);

      setTimeout(() => setShowPopup(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20 p-4 gap-4">

      {/* LEFT SIDE HEADING */}
      <div>
        <h1 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent leading-tight">
          QuizMaster
        </h1>
      </div>

      {/* REGISTER BOX */}
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">Create Account</h2>

        <div className="flex flex-col gap-4">
          <div className="flex items-center border rounded-xl p-3 gap-3">
            <User className="text-primary" />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="flex items-center border rounded-xl p-3 gap-3">
            <Mail className="text-primary" />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex items-center border rounded-xl p-3 gap-3">
            <Lock className="text-primary" />
            <input
              type="password"
              placeholder="Create Password"
              className="w-full outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            className="w-full bg-primary text-white py-3 rounded-xl hover:bg-primary/90 transition"
            onClick={handleRegister}
          >
            Register
          </button>
        </div>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <a href="/" className="text-primary font-semibold">
            Login
          </a>
        </p>
      </div>

      {/* POPUP */}
      {showPopup && (
        <div className="fixed bottom-5 right-5 bg-black text-white p-4 rounded-xl shadow-lg animate-slide-up">
          {popupMessage}
        </div>
      )}
    </div>
  );
};

export default Register;
