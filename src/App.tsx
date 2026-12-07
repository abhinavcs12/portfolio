import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { BootPreloader } from "./components/BootPreloader";
import { CustomCursor } from "./components/CustomCursor";
import { InteractiveBackground } from "./components/InteractiveBackground";
import { Navbar } from "./components/Navbar";
import { RouteTransition } from "./components/RouteTransition";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { ExperiencePage } from "./pages/ExperiencePage";
import { ContactPage } from "./pages/ContactPage";
import { DemoPage } from "./pages/DemoPage";

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="relative min-h-screen selection:bg-[#b85d43]/25">
          <InteractiveBackground />
          <div className="relative z-10">
            <BootPreloader />
            <CustomCursor />
          <Navbar />
          <RouteTransition>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:id" element={<ProjectDetailPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/demo" element={<DemoPage />} />
            </Routes>
          </RouteTransition>
          </div>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
