import React from 'react';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App() {
    return (
        <div style={{ textAlign: 'center' }}>
            <h1>Task Management Dashboard</h1>
            <TaskInput />
            <TaskList />
        </div>
    );
}

export default App;