import React from "react";
import "@/App.css";
import Header from "./components/Header";
import HeroAbout from "./components/HeroAbout";
import WorkServices from "./components/WorkServices";
import ContactFooter from "./components/ContactFooter";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="bg-[#1a1c1b] min-h-screen">
      <Header />
      <main>
        <HeroAbout />
        <WorkServices />
        <ContactFooter />
      </main>
      <Toaster />
    </div>
  );
}

export default App;
