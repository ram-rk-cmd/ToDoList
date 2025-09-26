
import styles from "./style.css"   
import React, { useState } from "react";
 

function ToDoList() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setnewTask] = useState("");

    function handleInputChange(event) {
        setnewTask(event.target.value);
    }

    function addTask() {
        if (newTask.trim() !== "") {
           
            const taskObject = {
                text: newTask,
                timestamp: new Date().toLocaleString() // e.g., "9/24/2025, 9:55:10 AM"
            };
            setTasks(t => [...t, taskObject]);
            setnewTask("");
        }
    }

    function deleteTask(index) {
        setTasks(t => t.filter((task, i) => i !== index));
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] =
                [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] =
                [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    return (
        <>
            <div className="ToDoList">
                <h1>To-Do List</h1>
                <input
                    type="text"
                    placeholder="Enter a new task"
                    value={newTask}
                    onChange={handleInputChange} />
                <button className="add-button" onClick={addTask}>Add</button>
            </div>

            <ol>
                {tasks.map((task, index) =>
                    <li key={index}>
                       
                        <span className="text">{task.text}</span>
                        <span className="timestamp">{task.timestamp}</span>

                        <button className="delete-button"
                            onClick={() => deleteTask(index)}>Delete</button>

                        <button className="move"
                            onClick={() => moveTaskUp(index)}>Move up</button>

                        <button className="move"
                            onClick={() => moveTaskDown(index)}>Move down</button>
                    </li>
                )}
            </ol>
        </>
    );
}

export default ToDoList;