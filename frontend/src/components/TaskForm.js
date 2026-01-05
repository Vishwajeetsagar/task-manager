import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TaskService from '../services/TaskService';

const TaskForm = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('PENDING');
    const [dueDate, setDueDate] = useState('');
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            TaskService.getTaskById(id)
                .then(response => {
                    const task = response.data;
                    setTitle(task.title);
                    setDescription(task.description || '');
                    setStatus(task.status);
                    if (task.dueDate) {
                        setDueDate(task.dueDate.split('T')[0]);
                    }
                })
                .catch(error => {
                    console.log('Error loading task:', error);
                });
        }
    }, [id]);

    const saveTask = (e) => {
        e.preventDefault();

        let formattedDueDate = null;
        if (dueDate) {
            // Append time to make it LocalDateTime compatible if needed, or just send date
            // Ideally backend should handle LocalDate or LocalDateTime properly
            formattedDueDate = dueDate + 'T00:00:00';
        }

        const task = { title, description, status, dueDate: formattedDueDate };

        if (id) {
            TaskService.updateTask(id, task)
                .then(() => navigate('/'))
                .catch(error => console.log('Error updating task:', error));
        } else {
            TaskService.createTask(task)
                .then(() => navigate('/'))
                .catch(error => console.log('Error creating task:', error));
        }
    };

    return (
        <div className="row justify-content-center">
            <div className="col-md-8">
                <div className="card">
                    <div className="card-header">
                        <h3>{id ? 'Update Task' : 'Add New Task'}</h3>
                    </div>
                    <div className="card-body">
                        <form onSubmit={saveTask}>
                            <div className="mb-3">
                                <label className="form-label">Title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-control"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    rows="3"
                                ></textarea>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Status</label>
                                <select
                                    className="form-select"
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                >
                                    <option value="PENDING">Pending</option>
                                    <option value="COMPLETED">Completed</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Due Date</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={dueDate}
                                    onChange={(e) => setDueDate(e.target.value)}
                                />
                            </div>
                            <div className="d-grid gap-2">
                                <button type="submit" className="btn btn-success">Save</button>
                                <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskForm;
