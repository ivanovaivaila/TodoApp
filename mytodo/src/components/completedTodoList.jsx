import TodoList from "./todoList";
import ListTitle from "./listTitle";

export default function CompletedTodoList({title,list,fullList, onToggle}){
    return(<>
        <div className="todo-section">
            <ListTitle
                title={title}
                list={list}
                fullList={fullList}
            />

            <TodoList list={list} onToggle={onToggle} />
        </div>
    </>);
}