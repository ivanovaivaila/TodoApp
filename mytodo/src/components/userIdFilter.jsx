import { useState, useMemo, useEffect } from "react";

export default function UserIdFilter({ list = [], onFilterChange }) {
    const [selectedUser, setSelectedUser] = useState("all");

    const userIds = useMemo(() => {
        const ids = new Set(list.map(item => item.userId));
        return Array.from(ids).sort((a, b) => a - b);
    }, [list]);

    useEffect(() => {
        if (selectedUser === "all") {
            onFilterChange(null); // no filter
        } else {
            onFilterChange(Number(selectedUser)); // send userId
        }
    }, [selectedUser, onFilterChange]);

    return (
        <div className="left-filter">
            <label className="filter-title">Filter by User</label>

            <select
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
                className="filter-dropdown"
            >
                <option value="all">All</option>

                {userIds.map(id => (
                    <option key={id} value={id}>
                        User {id}
                    </option>
                ))}
            </select>
        </div>
    );
}