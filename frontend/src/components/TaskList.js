import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TaskService from '../services/TaskService';

const TaskList = () => {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = () => {
        TaskService.getAllTasks()
            .then(response => {
                setTasks(response.data);
            })
            .catch(error => {
                console.log('Error loading tasks:', error);
            });
    };

    const deleteTask = (id) => {
        if(window.confirm('Are you sure you want to delete this task?')) {
            TaskService.deleteTask(id)
                .then(() => {
                    loadTasks();
                })
                .catch(error => {
                    console.log('Error deleting task:', error);
                });
        }
    };

    const getStatusBadge = (status) => {
        return status === 'COMPLETED' ? 'badge bg-success' : 'badge bg-warning text-dark';
    };

    return (
        <div>
            <h2 className="mb-4">Task List</h2>
            <div className="row">
                {tasks.map(task => (
                    <div className="col-md-4 mb-4" key={task.id}>
                        <div className="card task-card h-100">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <h5 className="card-title">{task.title}</h5>
                                    <span className={getStatusBadge(task.status)}>{task.status}</span>
                                </div>
                                <p className="card-text">{task.description}</p>
                                <p className="card-text"><small className="text-muted">Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}</small></p>
                            </div>
                            <div className="card-footer bg-transparent border-top-0">
                                <Link to={`/edit/${task.id}`} className="btn btn-primary btn-sm me-2">Edit</Link>
                                <button onClick={() => deleteTask(task.id)} className="btn btn-danger btn-sm">Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
                {tasks.length === 0 && (
                    <div className="col-12 text-center">
                        <p className="text-muted">No tasks found. Create one to get started!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaskList;
