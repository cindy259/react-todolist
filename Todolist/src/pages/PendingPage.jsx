import TodoList from "../components/TodoList"

export default function PendingPage({ taskList, onToggle, onDelete, onEdit }) {
    const pendingList = taskList.filter(task => !task.completed)
    return (
        <div>
            <h3>待办任务</h3>
            <TodoList
                list={pendingList}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
            />
        </div>
    )
}