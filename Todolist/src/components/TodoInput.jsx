export default function TodoInput({ inputValue, setInputValue, onAdd }) {
    return (
        <div style={{ margin: '20px 0' }}>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder='请输入任务...'
                style={{ padding: '8px', width: '300px' }}
            />
            <button
                onClick={onAdd}
                style={{ padding: '8px 16px', marginLeft: '10px' }}
            >
                添加任务
            </button>
        </div>
    )
}