import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
} from "./components";

import { StarsCanvas } from "./components/canvas";

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="relative z-0 min-h-screen bg-primary text-white">
        <a
          href="#main-content"
          className="skip-link"
        >
          Skip to main content
        </a>

        <div className="bg-hero-pattern bg-cover bg-center bg-no-repeat">
          <Navbar />
          <Hero />
        </div>

        <main id="main-content">
          <About />
          <Experience />
          <Tech />
          <Works />
          <Feedbacks />

          <div className="relative z-0 overflow-hidden">
            <Contact />
            <StarsCanvas />
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;