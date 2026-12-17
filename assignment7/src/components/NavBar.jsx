import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useCartStore } from "../store/cartStore";

export default function NavBar({ theme, onToggleTheme }) {
  const { user, isAuthenticated, logoutUser } = useAuth();
  const items = useCartStore((state) => state.items);
  const navigate = useNavigate();

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    logoutUser();
    navigate("/", { replace: true });
  };

  return (
    <header className="navbar">
      <div className="brand">
        <NavLink to="/" end>
          DummyShop
        </NavLink>
      </div>

      <nav className="nav-links" aria-label="Primary navigation">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/cart">Cart ({itemCount})</NavLink>
      </nav>

      <div className="nav-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label="Toggle color theme"
        >
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>

        {isAuthenticated ? (
          <div className="auth-controls">
            <span className="user-badge">{user.username}</span>
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </div>
    </header>
  );
}