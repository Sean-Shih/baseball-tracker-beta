import { NavLink } from "react-router-dom";

const navigationItems =[
    {
        label: "Dashboard",
        path: "/",
        icon: "◫"
    },
    {
        label: "Players",
        path: "/players",
        icon: "⚾"
    },
    {
        label: "Add Player",
        path: "/players/new",
        icon: "+"
    },
    {
        label: "Favourites",
        path: "/favourites",
        icon: "★"
    },

];

export default function Sidebar() {
    return (
        <aside className="app-sidebar">
            <div className="sidebar-brand">
                <div className="sidebar-logo">⚾</div>
                <div>
                    <h1>Baseball Statistics</h1>
                    <p>Baseball Analytics</p>
                </div>
            </div>

            <nav className="sidebar-navigation">
                <p className="sidebar-section-label">MENU</p>

                {navigationItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === "/"}
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? "active" : ""}`
                        }
                    >
                        <span className="sidebar-link-icon">{item.icon}</span>
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="sidebar-footer">
                <p>Baseball Analytics Dashboard</p>
                <span>Track the game.</span>
            </div>
        </aside>
    )
}