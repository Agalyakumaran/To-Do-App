import React,{useState} from "react";
import"./index.css";
import App from './App.jsx';
const TodoApp = () => { 
  const [task, setTask] = useState(""); // Input state 
  const [todos, setTodos] = useState([]); // List of tasks 
 
  // Add new task 
  const addTask = () => { 
    if (task.trim() === "") return; 
 
    const newTask = { 
      id: Date.now(), 
      text: task, 
      completed: false, 
    }; 
 
    setTodos([newTask, ...todos]); 
    setTask(""); 
  }; 
  const toggleComplete = (id) => { 
    const updatedTodos = todos.map((todo) => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo 
    ); 
    setTodos(updatedTodos); 
  }; 
  const deleteTask = (id) => { 
    const updatedTodos = todos.filter((todo) => todo.id !== id); 
    setTodos(updatedTodos); 
  }; 
 
  return ( 
    <div style={styles.container}>
      <div style={styles.box}>
      <h1>
 To-Do List</h1> 
     <div style={styles.inputWrapper}> 
        <input 
          type="text" placeholder="Enter a task..." value={task} onChange={(e) => setTask(e.target.value)} 
          style={styles.input} 
        /> 
        <button onClick={addTask} style={styles.addBtn}>Add</button> 
      </div> 
 
      <ul style={styles.list}> 
        {todos.map((todo) => ( 
          <li key={todo.id} style={styles.listItem}> 
            <span 
              onClick={() => toggleComplete(todo.id)} 
              style={{  ...styles.taskText,  textDecoration: todo.completed ? "line-through" : "none",  color: todo.completed ? "gray" : "black", 
              }} 
            > 
              {todo.text} 
            </span> 
            <button onClick={() => deleteTask(todo.id)} style={styles.deleteBtn}> ❌
 </button> 
    </li> 
  ))} 
      </ul>
      </div>  
    </div> 
  ); 
}; 
 
const styles = { 
  container: {
    
    width: "400px", 
    margin: "50px", 
    padding: "20px",
    align:"center", 
    border: "2px solid #ddd", 
    borderRadius: "10px", 
    backgroundColor: "skyblue", 
    textAlign: "center", 
  },
  box:{
    textalign:"center",
  }, 
  inputWrapper: { 
    display: "flex", 
    gap: "40px", 
    marginBottom: "20px", 
  }, 
  input: { 
    flex: 1, 
    padding: "10px", 
    fontSize: "16px", 
  }, 
  addBtn: { 
    padding: "10px 20px", 
    fontSize: "16px", 
    cursor: "pointer", 
  }, 
  list: { 
    listStyle: "none", 
    padding: 0, 
  }, 
  listItem: { 
    display: "flex", 
    justifyContent: "space-between", 
    padding: "10px", 
    backgroundColor: "#fff", 
    marginBottom: "10px", 
    borderRadius: "5px", 
    alignItems: "center", 
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)", 
  }, 
  taskText: { 
flex: 1, 
cursor: "pointer", 
textAlign: "left", 
}, 
deleteBtn: { 
background: "none", 
border: "none", 
fontSize: "16px", 
cursor: "pointer", 
}, 
}; 
export default TodoApp;
