interface SearchBarProps {
    searchTerm: string;
    onSearch: (searchTerm: string) => void;
}

export default function SearchBar({ searchTerm, onSearch }: SearchBarProps) {

    return (
        <div className="search-bar">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="search-bar-icon" aria-hidden="true">
                <circle cx="11" cy="11" r="7"/>
                <path d="m20 20-4-4"/>
            </svg>
            <input  
                aria-label="Search players"
                type="text"
                placeholder="Search players by name or team..."
                value={searchTerm}
                onChange={(event) => onSearch(event.target.value)}
            />

            {searchTerm && (
                <button 
                    type="button"
                    className="search-clear-button"
                    aria-label="Clear search"
                    onClick={() => onSearch("")}
                >
                    ⤬
                </button>
            )}
        </div>
        
    );
}