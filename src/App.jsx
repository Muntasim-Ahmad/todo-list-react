// import { useEffect, useState } from 'react';
import React from "react";
import "./App.css";
import { BiPlus } from 'react-icons/bi';
import { MdDelete } from 'react-icons/md';

import Button from "./components/Button";

const App = () => {
    const [newTask, setNewTask] = React.useState('');
    const [myTasks, setMyTasks] = React.useState([
        { id: 1, taskTitle: 'Complete TypeScript practice', isComplete: true },
        { id: 2, taskTitle: 'Complete JavaScript practice', isComplete: false },
    ]);

    const completedTasks = myTasks.filter((task) => task.isComplete).length;
    const progress = myTasks.length ? Math.round((completedTasks / myTasks.length) * 100) : 0;

    const addTask = () => {
        const taskTitle = newTask.trim();
        if (!taskTitle) return;

        setMyTasks((tasks) => [
            ...tasks,
            { id: Date.now(), taskTitle, isComplete: false },
        ]);
        setNewTask('');
    };

    const deleteTask = (taskId) => {
        setMyTasks((tasks) => tasks.filter((task) => task.id !== taskId));
    };

    const toggleTask = (taskId) => {
        setMyTasks((tasks) =>
            tasks.map((task) =>
                task.id === taskId
                    ? { ...task, isComplete: !task.isComplete }
                    : task
            )
        );
    };

    const printHello = () => {
        console.log("hello")
    }

    // console.log("hello")



    //[] dependecy array


    const [myName, setMyName] = React.useState("Muntasim");

    React.useEffect(() => { printHello() }, [myTasks, newTask])



    // React.useEffect(() => {
    //     setTimeout(() => {
    //         setMyName("Ahmad")
    //     }, 2000);
    // }, [])



    React.useEffect(() => {
        const interval = setInterval(() => {
            setMyName((p) =>
                p === "Muntasim" ? "Ahmad" : "Muntasim"
            );
        }, 1000);

        return () => clearInterval(interval);
    }, []);


    return (
        <main className="app-shell">

            <div>{myName}</div>
            <section className="task-panel" aria-label="Task manager">
                <header className="panel-header">
                    <div>
                        <p className="eyebrow">Today</p>
                        <h1>My Tasks</h1>
                    </div>
                    <div className="task-count" aria-label={`${completedTasks} of ${myTasks.length} tasks completed`}>
                        <strong>{completedTasks}</strong>
                        <span>/ {myTasks.length}</span>
                    </div>
                </header>

                <div className="progress-section">
                    <div className="progress-copy">
                        <span>Daily progress</span>
                        <strong>{progress}%</strong>
                    </div>
                    <div className="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={progress}>
                        <span style={{ width: `${progress}%` }} />
                    </div>
                </div>

                <form
                    className="task-form"
                    onSubmit={(event) => {
                        event.preventDefault();
                        addTask();
                    }}
                >
                    <label className="sr-only" htmlFor="new-task">Add a new task</label>
                    <input
                        id="new-task"
                        value={newTask}
                        onChange={(event) => setNewTask(event.target.value)}
                        placeholder="What needs to be done?"
                        autoComplete="off"
                    />
                    <button type="submit" aria-label="Add task" disabled={!newTask.trim()}>
                        <BiPlus size={22} />
                    </button>

                </form>

                <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>

                    <Button title={"click here"}></Button>

                    <Button title={"click me"}></Button>

                    <Button yebewani={() => console.log("3rd clicked")} ></Button>
                    <Button ></Button>
                    <Button bg={"red"}></Button>
                    <Button elementtt={<div>hello</div>} ></Button>

                </div>








                <div className="task-list">
                    {myTasks.length === 0 ? (
                        <div className="empty-state">
                            <span>✓</span>
                            <p>All clear! Add a task to get started.</p>
                        </div>
                    ) : (
                        myTasks.map((task) => (
                            <div className={`task-item${task.isComplete ? ' completed' : ''}`} key={task.id}>
                                <label className="check-control">
                                    <input
                                        type="checkbox"
                                        checked={task.isComplete}
                                        onChange={() => toggleTask(task.id)}
                                        aria-label={`Mark ${task.taskTitle} as ${task.isComplete ? 'incomplete' : 'complete'}`}
                                    />
                                    <span className="custom-check" aria-hidden="true" />
                                </label>

                                <span className="task-title">{task.taskTitle}</span>

                                <button
                                    className="delete-button"
                                    type="button"
                                    onClick={() => deleteTask(task.id)}
                                    aria-label={`Delete ${task.taskTitle}`}
                                >
                                    <MdDelete size={19} />
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </section>


        </main>
    );
}

export default App;