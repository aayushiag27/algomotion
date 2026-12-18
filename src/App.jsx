import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Learn from "./pages/Learn";
import AlgorithmRace from "./components/AlgorithmRace";
import SearchingVisualizer from "./components/SearchingVisualizer";
import Login from "./pages/Login";
import "./App.css";
import ForgotPassword from "./pages/ForgotPassword";
import Signup from "./pages/Signup";
import VerifyEmail from "./pages/VerifyEmail";
import ResetPassword from "./pages/ResetPassword";
import SortingVisualizer from "./components/SortingVisualizer";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/race" element={<AlgorithmRace />} />
          <Route path="/searching" element={<SearchingVisualizer />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/sorting" element={<SortingVisualizer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;