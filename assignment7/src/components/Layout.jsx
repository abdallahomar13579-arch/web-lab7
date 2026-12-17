import { Outlet } from "react-router";
import { useLocalStorage } from "../hooks/useLocalStorage";
import NavBar from "./NavBar";

export default function Layout() {
  const [theme, setTheme] = useLocalStorage("assignment7_theme", "light");

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={`app-shell theme-${theme}`}>
      <NavBar theme={theme} onToggleTheme={handleToggleTheme} />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>Assignment 7 — DummyJSON Storefront</p>
      </footer>
    </div>
  );
}