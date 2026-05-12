import { useState } from 'react'

const App = () => {
  const [todos, setTodos] = useState([])
  const [todoTitle, setTodoTitle] = useState('')
  const [todoId, setTodoId] = useState(todos.length + 1)
  const handleAddFormChanges = (e) => {
    setTodoTitle(e.target.value)
  }
  const handleAddTodo = () => {
    if (todoTitle === '') return
    setTodos([...todos, { id: todoId, title: todoTitle }])
    setTodoId(todoId + 1)
    setTodoTitle('')
  }
  const handleDeleteTodo = (targetTodo) => {
    setTodos(todos.filter((todo) => todo !== targetTodo))
  }
  const handleKeyDown = (e) => {
    if(e.key === 'Enter'){
      handleAddTodo()
    }

  }

  return (
    <>
    <div>
    <input type="text" label="タイトル" value={todoTitle} onChange={handleAddFormChanges} onKeyDown={handleKeyDown} />
    <button  style={{ marginLeft: '10px', marginTop: '10px' }} onClick={handleAddTodo}>作成</button>
    </div>
    
    <p>Todo数: {todos.length}</p>

    <ul style={{width:'300px', margin:'10px auto', textAlign:'left'}}>
      {todos.map((todo) => (
        <li style={{padding:'10px',marginBottom: '10px', display: 'flex', justifyContent: 'space-between', backgroundColor: '#eee' }} key={todo.id}><span>{todo.title}</span>
        <button onClick={() => handleDeleteTodo(todo)}>削除</button></li>
      ))}
    </ul>
    </>
  )
}


export default App