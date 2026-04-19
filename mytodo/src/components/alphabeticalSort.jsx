import { useState } from "react";

export default function AlphabeticalSort({ onFilterChange }) {
    const [sortOrder, setSortOrder] = useState("none");

    const handleChange = (e) => {
        const value = e.target.value;
        setSortOrder(value);
        onFilterChange(value);
    };

    return (
        <div className="left-filter">
            <label className="filter-title">Sort Alphabetically</label>

            <select
                value={sortOrder}
                onChange={handleChange}
                className="filter-dropdown"
            >
                <option value="none">Default</option>
                <option value="asc">A → Z</option>
                <option value="desc">Z → A</option>
            </select>
        </div>
    );
}