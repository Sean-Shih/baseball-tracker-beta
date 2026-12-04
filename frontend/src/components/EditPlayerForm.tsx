import { useState } from "react";
import type { FormEvent } from "react";
import type { Player } from "../types/player";
import { updatePlayer } from "../services/playerService";

interface EditPlayerFormProps {
    player: Player;
    onPlayerUpdated: () => void;
    onCancel: () => void;
}

export default function EditPlayerForm({
    player,
    onPlayerUpdated,
    onCancel
}: EditPlayerFormProps) {
    
    const [name, setName] = useState(player.name);
    const [team, setTeam] = useState(player.team);
    const [position, setPosition] = useState(player.position);

    const [battingAvg, setBattingAvg] = useState(player.battingAvg?.toString() ?? "");
    const [obp, setObp] = useState(player.obp?.toString() ?? "");
    const [slugging, setSlugging] = useState(player.slugging?.toString() ?? "");
    const [era, setEra] = useState(player.era?.toString() ?? "");

    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setIsSubmitting(true);
        setSuccessMessage("");
        setErrorMessage("");

        const playerData = {
            name: name.trim(),
            team: team.trim(),
            position,
            battingAvg: battingAvg.trim() === "" ? null : Number(battingAvg),
            obp: obp.trim() === "" ? null : Number(obp),
            slugging: slugging.trim() === "" ? null : Number(slugging),
            era: era.trim() === "" ? null : Number(era)
        };

        updatePlayer(player.id, playerData)
            .then((editedPlayer) => {
                
                setSuccessMessage("Player updated successfully!");
                setErrorMessage("");
                
                onPlayerUpdated();
            })
            .catch((error) => {

                setErrorMessage(error instanceof Error ? error.message : "An unexpected error occurred."); 
            })
            .finally(()=> {
                setIsSubmitting(false);
            });          
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="edit-player-form"
        >
            <div className="edit-player-header">
                <div>
                    <div>
                        <p className="add-player-eyebrow">PLAYER MANAGEMENT</p>
                        <h2>Edit Player</h2>
                        <p>Update {player.name}'s statistics</p>
                    </div>

                    <button
                        type="button"
                        className="edit-player-close"
                        onClick={onCancel}
                        disabled={isSubmitting}
                        aria-label="Close edit form"
                    >
                        ⤬
                    </button>
                </div>

                {successMessage && (
                    <p className="form-message form-success" role="status">{successMessage}</p>
                )}

                {errorMessage && (
                    <p className="form-message form-error" role="alert">{errorMessage}</p>
                )}

                <div className="form-selection">
                    <h3 className="form-selection-title">Player Information</h3>

                    <div className="form-fields-grid">
                        <div className="form-field">
                            <label htmlFor="edit-name">Name</label>
                            <input
                                id="edit-name"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="edit-team">Team</label>
                            <input
                                id="edit-team"
                                value={team}
                                onChange={(event) => setTeam(event.target.value)}
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="edit-position">Position</label>
                            <select
                                id="edit-position"
                                value={position}
                                onChange={(event) => setPosition(event.target.value)}
                                required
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
                </div>

                <div className="form-selection">
                    <h3 className="form-selection-title">Player Statistics</h3>
                        <div className="form-fields-grid">
                            <div className="form-field">
                                <label htmlFor="edit-battingAvg">Batting Average</label>
                                <input
                                    id="edit-battingAvg"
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
                            <label htmlFor="edit-obp">On-Base Percentage</label>
                            <input
                                id="edit-obp"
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
                            <label htmlFor="edit-slugging">Slugging Percentage</label>
                            <input
                                id="edit-slugging"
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
                            <label htmlFor="edit-era">Earned Run Average</label>
                            <input
                                id="edit-era"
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

                <div className="edit-player-actions">
                    <button
                        type="button"
                        className="edit-player-cancel"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="edit-player-submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </div>
        </form>
    );
}