import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Pending");
    const [priority, setPriority] = useState("Medium");

    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [editStatus, setEditStatus] = useState("");
    const [editPriority, setEditPriority] = useState("");

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await api.get(
                "/tasks",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setTasks(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    const createTask = async () => {

        try {

            const token =
                localStorage.getItem("token");

            await api.post(
                "/tasks",
                {
                    title,
                    description,
                    status,
                    priority
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setTitle("");
            setDescription("");
            setStatus("Pending");
            setPriority("Medium");

            fetchTasks();

        } catch (error) {

            console.log(error);

        }
    };

    const deleteTask = async (taskId) => {

    try {

        const token =
            localStorage.getItem("token");

        await api.delete(
            `/tasks/${taskId}`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

        fetchTasks();

    } catch (error) {

        console.log(error);

    }
    };

    const startEdit = (task) => {

    setEditingId(task._id);

    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditStatus(task.status);
    setEditPriority(task.priority);
    };

    const updateTask = async () => {

    try {

        const token =
            localStorage.getItem("token");

        await api.put(
            `/tasks/${editingId}`,
            {
                title: editTitle,
                description: editDescription,
                status: editStatus,
                priority: editPriority
            },
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

        setEditingId(null);

        fetchTasks();

    } catch (error) {

        console.log(error);

    }
    };

    const logout = () => {

        localStorage.removeItem("token");

        navigate("/");

    };

    return (
        <div>

            <h2>Dashboard</h2>

            <button onClick={logout}>
                Logout
            </button>

            <hr />

            <h3>Create Task</h3>

            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) =>
                    setTitle(e.target.value)
                }
            />

            <br />
            <br />

            <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) =>
                    setDescription(e.target.value)
                }
            />
            <br />
            <br />
            <label>Status: </label>
            <select
                value={status}
                onChange={(e) =>
                    setStatus(e.target.value)
                }
            >
                <option value="Pending">
                    Pending
                </option>

                <option value="In Progress">
                    In Progress
                </option>

                <option value="Completed">
                    Completed
                </option>
            </select>
            <br />
            <br />

            <label>Priority: </label>
            <select
                value={priority}
                onChange={(e) =>
                    setPriority(e.target.value)
                }
            >
                <option value="Low">
                    Low
                </option>

                <option value="Medium">
                    Medium
                </option>

                <option value="High">
                    High
                </option>
            </select>

            <br />
            <br />
            <button onClick={createTask}>
                Create Task
            </button>

            <hr />

            {
                tasks.map(task => (

                    <div
                        key={task._id}
                        style={{
                            border: "1px solid black",
                            margin: "10px",
                            padding: "10px"
                        }}
                    >
                        <h3>{task.title}</h3>

                        <p>{task.description}</p>

                        <p>
                            Status:
                            {task.status}
                        </p>

                        <p>
                            Priority:
                            {task.priority}
                        </p>
                        <p>
                            Assigned User: {task.assignedUser?.name}
                        </p>

                        <p>
                            Created Date:
                            {" "}
                            {new Date(task.createdAt).toLocaleString()}
                        </p>
                        <button
                            onClick={() =>
                                deleteTask(task._id)
                            }
                        >
                            Delete
                        </button>
                        <br />
                        <br />
                        <button
                            onClick={() =>
                                startEdit(task)
                            }
                        >
                            Edit
                        </button>

                        {
    editingId === task._id && (

        <div>

            <hr />

            <input
                type="text"
                value={editTitle}
                onChange={(e) =>
                    setEditTitle(e.target.value)
                }
            />

            <br />
            <br />

            <input
                type="text"
                value={editDescription}
                onChange={(e) =>
                    setEditDescription(e.target.value)
                }
            />

            <br />
            <br />

            <select
                value={editStatus}
                onChange={(e) =>
                    setEditStatus(e.target.value)
                }
            >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
            </select>

            <br />
            <br />

            <select
                value={editPriority}
                onChange={(e) =>
                    setEditPriority(e.target.value)
                }
            >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
            </select>

            <br />
            <br />

            <button
                onClick={updateTask}
            >
                Save
            </button>

        </div>

    )
}
                    </div>

                ))
            }

        </div>
    );
}

export default Dashboard;