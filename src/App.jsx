import React, { useEffect, useState } from 'react';
import "./App.css";
import { BiPlus } from 'react-icons/bi';

const App = () => {


    const [newTask, setNewTask] = useState("");

    const [myTasks, setMyTasks] = useState(["Today's Tasks", "Complete javeScript practice"])


    const addTask = () => {
        if (newTask == "") {
            alert("please add task text")
        }
        setMyTasks([...myTasks, newTask])
        setNewTask("")
    }

    return (
        <div className='wrapper'>
            <h1> My Tasks.</h1>
            <div>Stay organized, get things done</div>
            <div style={{ display: "flex", flexDirection: "row" }}>
                <input value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder='Add a new Task' />
                <BiPlus size={24} style={{ cursor: "pointer" }} onClick={addTask} />
            </div>
            {myTasks.map((task, index) => {
                return (
                    <div key={index}>
                        {task}
                    </div>
                );
            })}
        </div>
    )
}

export default App;