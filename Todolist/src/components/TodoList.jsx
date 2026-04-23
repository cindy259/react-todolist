import { useState } from "react"
export default function TodoList({ list, onToggle, onDelete, onEdit }) {
    const [editingId, setEditingId] = useState(null)
    const [editingText, setEditingText] = useState('')

    const startEditing = (task) => {
        setEditingId(task.id)
        setEditingText(task.text)
    }

    const cancelEdit = () => {
        setEditingId(null)
        setEditingText('')
    }

    const saveEdit = (taskId) => {
        onEdit(taskId, editingText)
        cancelEdit()
    }
    if (list.length === 0) {
        return <p>暂无任务，快来添加吧~</p>
    }
    return (
        <ul className="todo-list">
            {list.map((task) =>
                <li
                    key={task.id}
                    className={`todo-item ${task.completed ? 'completed' : ''}`}
                    onClick={() => {
                        if (editingId !== task.id) onToggle(task.id)
                    }}
                >
                    {editingId === task.id ? (
                        // 编辑状态：显示输入框 + 保存/取消按钮
                        <>
                            <input
                                value={editingText}
                                onChange={(e) => setEditingText(e.target.value)}
                                onClick={(e) => e.stopPropagation()} // 防止点击输入框触发 li 的点击事件
                                style={{ padding: '6px', width: '60%' }}
                            />
                            <div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        saveEdit(task.id)
                                    }}
                                    className="todo-actions"
                                >
                                    保存
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        cancelEdit()
                                    }}
                                >
                                    取消
                                </button>
                            </div>
                        </>
                    ) : (
                        // 普通状态：显示任务文本 + 编辑/删除按钮
                        <>
                            <span>{task.text}</span>
                            <div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        startEditing(task) // 触发编辑状态
                                    }}
                                    className="todo-actions"
                                >
                                    编辑
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        onDelete(task.id)
                                    }}
                                >
                                    删除
                                </button>
                            </div>
                        </>
                    )}
                </li>
            )}
        </ul>
    )
}