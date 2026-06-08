import { useState } from "react";
import Services from "./sections/Services";
import ReactLenis from "lenis/react";

import "./App.css";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import ServiceSummary from "./sections/ServiceSummary";
import About from "./sections/About";
import Work from "./sections/Works";
import ContactSummary from "./sections/ContactSummary";
import Contact from "./sections/Contact";

function App() {
 

  return (
    <ReactLenis root options={{ smooth: true }} className="relative w-screen min-h-screen overflow-x-auto">
      <Navbar />
      <Hero />
      <ServiceSummary />
      <Services />
      <About />
      <Work />
      <ContactSummary />
      <Contact />
    </ReactLenis>
  );
}

export default App;
