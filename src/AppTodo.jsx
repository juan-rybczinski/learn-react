import './App.css';
import {useState} from "react";
import TodoList from "./components/todo/TodoList.jsx";

export default function AppTodo() {
    const [todos, setTodos] = useState([
        {id: 0, text: 'HTML&CSS 공부하기', done: false},
        {id: 1, text: '자바스크립트 공부하기', done: false},
    ]);
    const [todoText, setTodoText] = useState('');

    const handleTodoTextChanged = (e) => {
        setTodoText(e.target.value);
    }

    const handleAddTodo = () => {
        setTodos([
            ...todos,
            {id: todos.length, text: todoText, done: false}
        ]);
        setTodoText('');
    }

    const handleDeleteTodo = (id) => {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleAddTodo();
            console.log(todoText);
        }
    }

    const handleToggleTodo = (id, done) => {
        const newTodos = todos.map((todo) => {
            if (todo.id === id) {
                return {...todo, done};
            }
            return todo;
        });
        setTodos(newTodos);
    }

    return (
        <>
            <h2>할 일 목록</h2>
            <input type='text' value={todoText} onChange={handleTodoTextChanged} onKeyDown={handleKeyDown}/>
            <button onClick={handleAddTodo}>추가</button>
            <TodoList todos={todos} onDeleteTodo={handleDeleteTodo} onToggleTodo={handleToggleTodo}/>
        </>
    )
}
