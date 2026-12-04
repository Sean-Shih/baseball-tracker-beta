import React, { useState } from "react";
import { createPlayer } from "../services/playerService";

type AddPlayerFormProps = {
    onPlayerAdded?: () => void;
};

export default function AddPlayerForm({ onPlayerAdded }: AddPlayerFormProps) {

    const [name, setName] = useState("")
    const [team, setTeam] = useState("")
    const [position, setPosition] = useState("P")
    const [battingAvg, setBattingAvg] = useState("")
    const [obp, setObp] = useState("");
    const [slugging, setSlugging] = useState("");
    const [era, setEra] = useState("")


    const [successMessage, setSuccessMessage] = useState("")
    const [errorMessage, setErrorMessage] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        setIsSubmitting(true);
        setSuccessMessage("");
        setErrorMessage("");

        const playerData = {
            name, 
            team,
            position,
            battingAvg: battingAvg.trim() === "" ? null : Number(battingAvg),
            obp: obp.trim() === "" ? null : Number(obp),
            slugging: slugging.trim() === "" ? null : Number(slugging),
            era: era.trim() === "" ? null : Number(era)
        };

        
        createPlayer(playerData)
            .then(() => {
                setSuccessMessage("Player added successfully!");
                setErrorMessage("");
                onPlayerAdded?.();

                setName("");
                setTeam("");
                setPosition("P");
                setBattingAvg("");
                setObp("");
                setSlugging("");
                setEra("");

        }).catch((error) => {
            setErrorMessage(error instanceof Error ? error.message : "An unexpected error occurred.");
            setSuccessMessage("");
        }).finally(() => {
            setIsSubmitting(false);
        })

    };

    return (
        <form onSubmit={handleSubmit} className="add-player-form">
            {successMessage && (
                <p className="form-message" role="status">
                    {successMessage}
                </p>
            )}
            {errorMessage && (
                <p className="form-message form-error" role="alert">
                    {errorMessage}
                </p>
            )}
            <h2 className="form-selection-title">Add Player</h2>
            <div className="form-selection">
                <h2 className="form-selection-title">Player Information</h2>
                <div className="form-fields-grid">
                    <div className="form-field">
                        <label htmlFor="player-name">Player Name</label>
                        <input
                            id="player-name"
                            name="name"
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Enter player name"
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="team">Team</label>
                        <input
                            id="team"
                            name="team"
                            type="text"
                            value={team}
                            onChange={(event) => setTeam(event.target.value)}
                            placeholder="Enter team"
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="position">Position</label>
                        <select
                            id="position"
                            name="position"
                            value={position}
                            onChange={(event) => setPosition(event.target.value)}
                        >
                            <option value="P">Pitcher</option>
                            <option value="C">Catcher</option>
                            <option value="1B">First Baseman</option>
                            <option value="2B">Second Baseman</option>
                            <option value="3B">Third Baseman</option>
                            <option value="SS">Shortstop</option>
                            <option value="LF">Left Fielder</option>
                            <option value="CF">Center Fielder</option>
                            <option value="RF">Right Fielder</option>
                            <option value="DH">Designated Hitter</option>
                        </select>
                    </div>
                </div>

                <div className="form-selection">
                    <h2 className="form-selection-title">Player Statistics</h2>

                    <div className="form-fields-grid">
                        <div className="form-field">
                            <label htmlFor="battingAvg">Batting Average</label>
                            <input
                                id="battingAvg"
                                name="battingAvg"
                                type="number"
                                min={0}
                                max={1}
                                step={0.001}
                                value={battingAvg}
                                onChange={(event) => setBattingAvg(event.target.value)}
                                placeholder="e.g. 0.300"
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="obp">On-Base Percentage</label>
                            <input
                                id="obp"
                                name="obp"
                                type="number"
                                min={0}
                                max={1}
                                step={0.001}
                                value={obp}
                                onChange={(event) => setObp(event.target.value)}
                                placeholder="e.g. 0.380"
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="slugging">Slugging Percentage</label>
                            <input
                                id="slugging"
                                name="slugging"
                                type="number"
                                min={0}
                                max={4}
                                step={0.001}
                                value={slugging}
                                onChange={(event) => setSlugging(event.target.value)}
                                placeholder="e.g. 0.500"
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="era">Earned Run Average</label>
                            <input
                                id="era"
                                name="era"
                                type="number"
                                min={0}
                                step={0.01}
                                value={era}
                                onChange={(event) => setEra(event.target.value)}
                                placeholder="e.g. 3.50"
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="add-player-submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Adding Player..." : "Add Player"}
                </button>
            </div>
        </form>
    );
}

