export default function ListTitle({title,list,fullList}) {
    return (<>
        <div className="todo-header">
            <span className="todo-title">{title}</span>
            <span className="todo-count">{list.length}/{fullList.length}</span>
        </div>
    </>);
}