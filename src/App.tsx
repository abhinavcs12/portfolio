import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Shuffle } from "lucide-react";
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

function randomEditorialPalette() {
  const isDark = Math.random() > 0.5;
  const hue = Math.floor(Math.random() * 360);
  const accentHue = (hue + 35 + Math.floor(Math.random() * 60)) % 360;

  if (isDark) {
    return {
      label: `Dark · H${hue}`,
      bgPrimary: `hsl(${hue}, 18%, 11%)`,
      bgSecondary: `hsl(${hue}, 16%, 16%)`,
      textPrimary: `hsl(${hue}, 20%, 93%)`,
      textMuted: `hsl(${hue}, 12%, 70%)`,
      accent: `hsl(${accentHue}, 42%, 62%)`,
      border: `hsl(${hue}, 14%, 24%)`,
    };
  }
  return {
    label: `Light · H${hue}`,
    bgPrimary: `hsl(${hue}, 28%, 94%)`,
    bgSecondary: `hsl(${hue}, 22%, 88%)`,
    textPrimary: `hsl(${hue}, 20%, 14%)`,
    textMuted: `hsl(${hue}, 12%, 38%)`,
    accent: `hsl(${accentHue}, 36%, 42%)`,
    border: `hsl(${hue}, 16%, 80%)`,
  };
}

function QuickPaletteToggle() {
  const [label, setLabel] = useState("Random Palette");

  const applyRandomPalette = () => {
    const p = randomEditorialPalette();
    const root = document.documentElement;
    root.style.setProperty("--bg-primary", p.bgPrimary);
    root.style.setProperty("--bg-secondary", p.bgSecondary);
    root.style.setProperty("--text-primary", p.textPrimary);
    root.style.setProperty("--text-muted", p.textMuted);
    root.style.setProperty("--accent", p.accent);
    root.style.setProperty("--border", p.border);
    root.style.setProperty("--svg-node", p.bgSecondary);
    root.style.setProperty("--svg-stroke", p.accent);
    setLabel(p.label);
  };

  return (
    <button
      onClick={applyRandomPalette}
      aria-label="Switch to a random color palette"
      className="font-mono-label fixed bottom-3 left-3 z-40 flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] tracking-wider uppercase shadow-md backdrop-blur-md transition-transform hover:scale-105 active:scale-95 sm:bottom-5 sm:left-5 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "color-mix(in srgb, var(--bg-secondary) 92%, transparent)",
        color: "var(--text-primary)",
      }}
    >
      <Shuffle size={14} style={{ color: "var(--accent)" }} />
      <span>{label}</span>
    </button>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="relative min-h-screen selection:bg-[#b85d43]/25">
          <InteractiveBackground />
          <div className="relative z-10">
            <BootPreloader />
            <CustomCursor />
          <Navbar />
          <QuickPaletteToggle />
          <RouteTransition>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:id" element={<ProjectDetailPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </RouteTransition>
          </div>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
