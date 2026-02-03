
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/register";
import HomeDashboard from "./components/HomeDashboard";
import Food from "./pages/food";
import FoodServices from "./components/FoodServices";




function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<HomeDashboard />} />
        <Route path="/food" element={<Food />} />
         <Route path="/food" element={<FoodServices />} />

      </Routes>
    </Router>
  );
}

export default App;
