
import { NavLink, Outlet } from "react-router-dom";
import { motion } from "framer-motion";

function MainLayout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink to="/" className="brand">
          <span className="brand-symbol">A</span>
          AlgoMotion
        </NavLink>

        <nav className="main-nav">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/explore" className="nav-link">Explore</NavLink>
          <NavLink to="/learn" className="nav-link">Learn</NavLink>
        </nav>

        <div className="header-actions">
          <NavLink to="/explore" className="header-cta">
            Start exploring <span>↗</span>
          </NavLink>
        </div>
      </header>

      <motion.main
        key={window.location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Outlet />
      </motion.main>
    </div>
  );
}

export default MainLayout;
