import TodoCard from "./todoCard";

export default function TodoList({fullList, list, title, onToggle, listType }) {
    return (
        <div className="todo-list">
            <div className="todo-container">
                {list.length === 0 ? (
                    <div className="empty-state">
                        No tasks here!
                    </div>
                ) : (
                    list.map((item) => (
                        <TodoCard
                            key={item.id}
                            id={item.id}
                            todoName={item.title || item.todoName}
                            status={item.completed}
                            onToggle={onToggle}
                            userId={item.userId}
                        />
                    ))
                )}
            </div>
        </div>
    );
}