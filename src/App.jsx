import Home from "./pages/Home.jsx";
import useTheme from "./hooks/useTheme.js";
import useRevealOnScroll from "./hooks/useRevealOnScroll.js";

/* ═══ App — theme state + scroll-reveal + Home page ═════════════ */

export default function App() {
  const { theme, toggle } = useTheme();
  useRevealOnScroll();

  return <Home theme={theme} toggle={toggle} />;
}
