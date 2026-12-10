import "./App.css";
import Homepage from "./pages/Homepage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import UpstoxUser from "./pages/UpstoxUser";
import UpstoxHomepage from "./pages/UpstoxHomepage";
import Portfolio from "./pages/Portfolio";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/upstox-user" element={<UpstoxUser />} />
        <Route path="/upstox-homepage" element={<UpstoxHomepage />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
    </Router>
  );
}

export default App;
