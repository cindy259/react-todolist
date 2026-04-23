import { useState, useEffect } from 'react'
import './App.css'
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import TodoInput from './components/TodoInput'
import PendingPage from './pages/PendingPage'
import DonePage from './pages/DonePage'
import LoginPage from './pages/LoginPage'
import { Tabs } from 'antd'

// 定义App函数组件（React组件首字母必须大写）
function App() {

  const location = useLocation()
  const navigate = useNavigate()

  const activeKey = location.pathname === '/done' ? 'done' : 'pending'

  const isLogin = localStorage.getItem('isLogin') === '1'

  const showTodoUI = isLogin && location.pathname !== '/login'

  //输入框内容
  const [inputValue, setInputValue] = useState('')

  //任务列表
  const [taskList, setTaskList] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('todolist')
      return savedTasks ? JSON.parse(savedTasks) : []
    } catch (error) {
      console.error('todolist 解析失败:', error)
      localStorage.removeItem('todolist')
      return []
    }
  })

  //添加任务函数
  const addTask = () => {
    const trimedValue = inputValue.trim()
    if (!trimedValue) {
      return
    }
    const newTask = {
      id: Date.now(),
      text: trimedValue,
      completed: false
    }
    setTaskList([...taskList, newTask])
    setInputValue('')
  }

  // 切换完成状态函数
  const toggleTask = (taskId) => {
    const newTaskList = taskList.map(task => {
      if (task.id === taskId) {
        return { ...task, completed: !task.completed }
      }
      return task
    })
    setTaskList(newTaskList)
  }
  //删除任务函数
  const deleteTask = (taskId) => {
    const newList = taskList.filter((task) => task.id !== taskId)
    setTaskList(newList)
  }

  const editTask = (taskId, newText) => {
    const trimmed = newText.trim()
    if (!trimmed) return

    const newList = taskList.map((task) =>
      task.id === taskId ? { ...task, text: trimmed } : task
    )
    setTaskList(newList)
  }
  const handleLogout = () => {
    localStorage.removeItem('isLogin')
    navigate('/login')
  }

  // 👉 新增：useEffect 监听taskList变化，同步到localStorage
  useEffect(() => {
    localStorage.setItem('todolist', JSON.stringify(taskList))
  }, [taskList])

  const totalCount = taskList.length
  const doneCount = taskList.filter((task) => task.completed).length
  const pendingCount = totalCount - doneCount

  const clearCompleted = () => {
    setTaskList(taskList.filter((task) => !task.completed))
  }

  const hasCompleted = taskList.some((task) => task.completed)

  return (
    <div className="app-container">
      {showTodoUI && <h1 className="page-title">待办事项</h1>}
      {showTodoUI && <div>总任务数：{totalCount}，待办：{pendingCount}，已办：{doneCount}</div>}
      {hasCompleted && (
        <button onClick={clearCompleted}>清空已完成</button>
      )}
      {showTodoUI && (
        <>
          {/* 输入组件 */}
          <TodoInput
            inputValue={inputValue}
            setInputValue={setInputValue}
            onAdd={addTask}
          />
          {/* 2. 路由导航栏（替代原来的筛选按钮） */}
          <div className="toolbar">
            <Tabs
              activeKey={activeKey}
              onChange={(key) => navigate(key === 'done' ? '/done' : '/pending')}
              items={[
                { key: 'pending', label: '待办' },
                { key: 'done', label: '已办' }
              ]}
            />
          </div>
          <button onClick={handleLogout}>
            退出登录
          </button>
        </>
      )}

      {/* 3. 路由配置 */}
      <Routes>
        <Route
          path="/login"
          element={isLogin ? <Navigate to="/pending" replace /> : <LoginPage />}
        />
        {/* 根路径根据登录状态动态重定向 */}
        <Route path="/" element={<Navigate to={isLogin ? '/pending' : '/login'} />} />

        {/* 给 /pending 加鉴权拦截 */}
        <Route
          path="/pending"
          element={isLogin ? (
            <PendingPage taskList={taskList} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask} />
          ) : (
            <Navigate to="/login" />
          )} />
        {/* 给 /done 加同样的鉴权拦截 */}
        <Route
          path="/done"
          element={isLogin ? (
            <DonePage taskList={taskList} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask} />
          ) : (
            <Navigate to="/login" />
          )} />
      </Routes>
    </div>
  )
}
//导出组件，供main.JSX使用
export default App
