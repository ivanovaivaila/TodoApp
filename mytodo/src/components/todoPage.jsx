import { useEffect, useState, useMemo } from "react";
import Utils from "../controllers/dataController";
import PendingTodoList from "./pendingTodoList";
import CompletedTodoList from "./completedTodoList";

export default function TodoPage() {
    const [todos, setTodos] = useState([]);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [sortOrder, setSortOrder] = useState("none");

    useEffect(() => {
        Utils.getTodos().then((data) => {
            setTodos(data);
        });
    }, []);

    const handleToggle = (id) => {
        setTodos((prev) =>
            prev.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        );
    };

    const { completedTodos, notCompletedTodos } = useMemo(() => {
        let filtered = todos;

        if (selectedUserId !== null) {
            filtered = filtered.filter(
                (item) => item.userId === selectedUserId
            );
        }

        return {
            completedTodos: filtered.filter((t) => t.completed),
            notCompletedTodos: filtered.filter((t) => !t.completed)
        };
    }, [todos, selectedUserId]);

    const sortList = (list) => {
        let sorted = [...list];

        if (sortOrder === "asc") {
            sorted.sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        } else if (sortOrder === "desc") {
            sorted.sort((a, b) =>
                b.title.localeCompare(a.title)
            );
        }

        return sorted;
    };

    return (
        <div className="todo-page">
            <h1 className="page-title">My Todo Dashboard</h1>
            <div className="todo-grid">
                
                <div className="todo-card">
                    <PendingTodoList
                        title="Pending Tasks"
                        list={sortList(notCompletedTodos)}
                        fullList={todos}
                        onToggle={handleToggle}
                        onFilterLists={setSelectedUserId}
                        onAlphabetSort={setSortOrder}
                    />
                </div>

                <div className="todo-card completed">
                    <CompletedTodoList
                        title="Completed Tasks"
                        list={completedTodos}
                        fullList={todos}
                        onToggle={handleToggle}
                    />
                </div>

            </div>
        </div>
    );
}