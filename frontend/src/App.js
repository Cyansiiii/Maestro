import React from "react";
import "./App.css";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import GrowthSection from "./components/GrowthSection";
import FeaturesSection from "./components/FeaturesSection";
import AIWorkforceSection from "./components/AIWorkforceSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQSection from "./components/FAQSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import ChatBubble from "./components/ChatBubble";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <HeroSection />
        <GrowthSection />
        <FeaturesSection />
        <AIWorkforceSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
      <ChatBubble />
    </div>
  );
}

export default App;
