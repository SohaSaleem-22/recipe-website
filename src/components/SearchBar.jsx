import "./SearchBar.css"

export default function SearchBar({ query, onChange}) {
    return (
        <div className="search-wrapper">
            <input
                type="text"
                className="search-input"
                placeholder="Search-recipes... (e.g. chicken, pasta, soup)"
                value={query}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    )
}