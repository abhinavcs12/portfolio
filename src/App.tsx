import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { BootPreloader } from "./components/BootPreloader";
import { CustomCursor } from "./components/CustomCursor";
import { InteractiveBackground } from "./components/InteractiveBackground";
import { Navbar } from "./components/Navbar";
import { RouteTransition } from "./components/RouteTransition";
import { HomePage } from "./pages/HomePage";

const AboutPage = lazy(() =>
  import("./pages/AboutPage").then((m) => ({ default: m.AboutPage }))
);
const ProjectsPage = lazy(() =>
  import("./pages/ProjectsPage").then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import("./pages/ProjectDetailPage").then((m) => ({
    default: m.ProjectDetailPage,
  }))
);
const ExperiencePage = lazy(() =>
  import("./pages/ExperiencePage").then((m) => ({ default: m.ExperiencePage }))
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((m) => ({ default: m.ContactPage }))
);

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="relative min-h-screen selection:bg-white/20">
          <InteractiveBackground />
          <div className="relative z-10">
            <BootPreloader />
            <CustomCursor />
            <Navbar />
            <RouteTransition>
              <Suspense
                fallback={
                  <div
                    className="flex min-h-[60vh] items-center justify-center font-mono-label text-xs uppercase tracking-widest"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Loading...
                  </div>
                }
              >
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/projects/:id" element={<ProjectDetailPage />} />
                  <Route path="/experience" element={<ExperiencePage />} />
                  <Route path="/contact" element={<ContactPage />} />
                </Routes>
              </Suspense>
            </RouteTransition>
          </div>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
