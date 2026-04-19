import TodoList from "./todoList";
import ListTitle from "./listTitle";
import UserIdFilter from "./userIdFilter";
import AlphabeticalSort from "./alphabeticalSort";

export default function PendingTodoList({ title, list, fullList, onToggle, onFilterLists, onAlphabetSort }) {

    return (<>
        <ListTitle title={title} list={list} fullList={fullList} ></ListTitle>
        <div className="filter-row">
            <UserIdFilter
                list={fullList}
                onFilterChange={onFilterLists}
            />

            <AlphabeticalSort
                list={list}
                onFilterChange={onAlphabetSort}
            />
        </div>
        <TodoList list={list} onToggle={onToggle}></TodoList>
    </>);
}