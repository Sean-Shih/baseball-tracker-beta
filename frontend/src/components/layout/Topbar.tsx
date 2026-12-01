import { useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const pageInformation: Record<string, { title: string; description: string }> = {
    "/": {
        title: "Dashboard",
        description: "View baseball analytics overview.",
    },
    "/players": {
        title: "Players",
        description: "Explore player statistics and information.",
    },
    "/favourites": {
        title: "Favourites",
        description: "View your saved players.",
    },
};

export default function Topbar() {
    const location = useLocation();
    const { theme, toggleTheme } = useTheme();

    const page = pageInformation[location.pathname] ?? {
        title: "Player Profile",
        description: "View detailed player statistics and information.",
    };

    return (
        <header className="app-topbar">
            <div>
                <h2>{page.title}</h2>
                <p>{page.description}</p>
            </div>

            <div className="topbar-actions">
                <button
                    type="button"
                    className="theme-toggle"
                    onClick={toggleTheme}
                    aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                >
                    <span aria-hidden="true">
                        {theme === "dark" ? "☼" : "☽"}
                    </span>
                </button>
                {/* <span className="topbar-status">MLB Analytics</span> */}
            </div>
        </header>
    );
}

