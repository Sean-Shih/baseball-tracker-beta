import { Link } from "react-router-dom"
import AddPlayerForm from "../components/AddPlayerForm"

export default function AddPlayer() {
    return (
        <section className="add-player-page">
            <div className="add-player-page-header">
                <Link to="/" className="add-player-back-link">
                    ← Back to Dashboard
                </Link>

                <p className="add-player-eyebrow">PLAYER MANAGEMENT</p>
                <h1>Add a Player</h1>
                <p className="add-player-description">
                    Add a player and enter their statistics.
                </p>
            </div>

            <div className="add-player-panel">
                <AddPlayerForm />
            </div>
        </section>
    );
}