import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../features/tasks/taskSlice';

function TaskInput() {
    const [task, setTask] = useState('');
    const dispatch = useDispatch();

    const handleAdd = () => {
        if (task.trim()) {
            dispatch(addTask(task));
            setTask('');
        }
    };

    return (
        <div>
            <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter task..."
            />
            <button onClick={handleAdd}>Add Task</button>
        </div>
    );
}

export default TaskInput;