import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, deleteTask } from '../features/tasks/taskSlice';

function TaskItem({ task }) {
    const dispatch = useDispatch();

    return (
        <div style={{ margin: '10px' }}>
            <span style={{
                textDecoration: task.completed ? 'line-through' : 'none'
            }}>
                {task.text}
            </span>

            <button onClick={() => dispatch(toggleTask(task.id))}>
                {task.completed ? 'Undo' : 'Done'}
            </button>

            <button onClick={() => dispatch(deleteTask(task.id))}>
                Delete
            </button>
        </div>
    );
}

export default TaskItem;