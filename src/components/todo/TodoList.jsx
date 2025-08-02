export default function TodoList({todos = [], onDeleteTodo, onToggleTodo}) {
    return (
        <>
            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>
                        <input type='checkbox' checked={todo.done}
                               onChange={(e) => onToggleTodo(todo.id, e.target.checked)}/>
                        <span>{todo.done ? <del>{todo.text}</del> : todo.text}</span>
                        <button onClick={() => onDeleteTodo(todo.id)}>X</button>
                    </li>
                ))}
            </ul>
        </>
    )
}
