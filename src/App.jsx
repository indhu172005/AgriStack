import { Route, Routes } from "react-router-dom";

import Navbar from"./pages/Navbar";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ForgotPassword from "./pages/Forget Password";
import ChatBox from "./pages/Chat";
import CropGuidance from "./pages/Cropguide";
import CropDetails from "./pages/Cropdetails";
import WeatherInsights from "./pages/Weatherinsights";
import CropDisease from "./pages/Cropdisease";
import AgriLearn from "./pages/Agrilearn";
import MarketAwareness from "./pages/Marketawarnes";
import LanguageSupport from "./pages/LanguageSupport";
import GovernmentSchemes from "./pages/Schemes";
import ProfitAnalyzer from "./pages/Calculator";
import MyFarm from "./pages/Dashboard";
import AgricultureStore from "./pages/Agristores";
import SoilHealth from "./pages/Soilhealth";
import WelcomeIntro from "./pages/Welcome";
import About from "./pages/Aboutus";

function App() {

    return (
        <>
            <WelcomeIntro />

            
            <Navbar />

            <Routes>

                <Route path="/register" element={<Register />} />

                <Route path="/login" element={<Login />} />

                <Route path="/" element={<Home />} />

                <Route path="/forgot-password" element={<ForgotPassword />} />

                <Route path="/chat-ai" element={<ChatBox />} />

                <Route path="/crops-guidence" element={<CropGuidance />} />

                <Route path="/crop-guidance/:id" element={<CropDetails />} />

                <Route path="/weather-insights" element={<WeatherInsights />} />

                <Route path="/crop-disease" element={<CropDisease />} />

                <Route path="/Agri-learn" element={<AgriLearn />} />

                <Route path="/market-awar" element={<MarketAwareness />} />

                <Route path="/language-support" element={<LanguageSupport />} />

                <Route path="/government-schemes" element={<GovernmentSchemes />} />

                <Route path="/project-check" element={<ProfitAnalyzer />} />

                <Route path="/Dashboard" element={<MyFarm />} />

                <Route path="/Store" element={<AgricultureStore />} />

                <Route path="/soil-health" element={<SoilHealth />} />

                <Route path="/About-us" element={<About />} />

            </Routes>
        </>
    );
}

export default App;