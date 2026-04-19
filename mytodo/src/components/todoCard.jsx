export default function TodoCard({ id, todoName, status, userId, onToggle }) {
    return (
        <div className={`card ${status ? "done" : ""}`}>

            <div className="card-left">
                <span className="card-id">{id}.</span>

                <span className="card-user">User {userId}</span>

                <span className="card-text">{todoName}</span>
            </div>

            <button
                className="card-btn"
                onClick={() => onToggle(id)}
            >
                {status ? "Undo" : "Done"}
            </button>
        </div>
    );
}