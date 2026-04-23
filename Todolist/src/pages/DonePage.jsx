import TodoList from "../components/TodoList"

export default function DonePage({ taskList, onToggle, onDelete, onEdit }) {
    const doneList = taskList.filter(task => task.completed)
    return (
        <div>
            <h3>已完成任务</h3>
            <TodoList
                list={doneList}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
            />
        </div>
    )
}