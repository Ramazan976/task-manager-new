import { useEffect, useState } from "react"


function App() {
    const [text, setText] = useState("");
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        async function fetchData() {
        try {
                const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
                const data = await res.json();
                setTasks(data); 
            } 
        catch (error) {
            console.log("Xeta bas verdi!" ,error);
        }    
        } 
        fetchData();

    }, []);

    const addTask = () => {
        if (text.trim() === "") return;
        const newTask = {
            id: Date.now(), 
            text,
            done:false,
        }
        setTasks([...tasks, newTask]);
        setText("");
    }

    const deleteBtn = (id) => {
        setTasks(tasks.filter(task => task.id !== id))
    }
    
    const toggleDone = (id) => {
        setTasks(tasks.map((task) => (
            task.id === id ? {...task, done: !task.done} : task
        )))
    }
    return (
        <div>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} className="rounded-[20px] border-gray-600 border mr-3"/>
            <button onClick={addTask} className="bg-blue-200 rounded-[15px] p-1">Elave et</button>
            <ul>
        {tasks.map((task) => (
            <li key={task.id} style={{ textDecoration: task.done ? "line-through" : "none", color: task.done ? "gray" : "black" }}> 
                

                <input type="checkbox" className="mr-2"
                checked={task.done} 
                onChange={() => toggleDone(task.id)}
                />
                {task.title} {task.text}

                <button onClick={() => deleteBtn(task.id)}>❌</button>
            </li>
        ))}
            </ul>
         
        </div>
    )
}
export default App