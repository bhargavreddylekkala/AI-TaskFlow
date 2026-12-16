
import { useEffect, useRef, useState } from "react";
import API from "../services/api";

const TaskList = ({ refreshTrigger, onTaskChanged }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [sort, setSort] = useState("newest");


  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editLoading, setEditLoading] = useState(false);

 
  const updatingSubtaskRef = useRef(false);
  const [updatingSubtask, setUpdatingSubtask] = useState(null);

  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    category: "General",
    dueDate: ""
  });


  const fetchTasks = async () => {
    try {
      setLoading(true);

      const response = await API.get("/tasks", {
        params: {
          search,
          status,
          priority,
          sort: sort === "newest" ? "" : sort
        }
      });

      setTasks(response.data.tasks || []);
      setError("");
    } catch (err) {
      console.error("Fetch tasks error:", err);
      setError("Unable to load tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [refreshTrigger, search, status, priority, sort]);

 
  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/tasks/${taskId}`);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== taskId)
      );

      if (editingTaskId === taskId) {
        setEditingTaskId(null);
      }

      onTaskChanged?.();
    } catch (err) {
      console.error("Delete task error:", err);
      setError("Unable to delete task. Please try again.");
    }
  };

  const handleEditClick = (task) => {
    setEditingTaskId(task._id);

    setEditForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      category: task.category || "General",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : ""
    });

    setError("");
  };

 
  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }));
  };

 
  const handleUpdateTask = async (e, taskId) => {
    e.preventDefault();

    setError("");
    setEditLoading(true);

    try {
      const response = await API.put(
        `/tasks/${taskId}`,
        editForm
      );

      const updatedTask = response.data.task;

      if (!updatedTask) {
        throw new Error("Updated task was not returned by the server.");
      }

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === taskId ? updatedTask : task
        )
      );

      setEditingTaskId(null);

    
      onTaskChanged?.();
    } catch (err) {
      console.error("Update task error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to update task. Please try again."
      );
    } finally {
      setEditLoading(false);
    }
  };

  
  const handleSubtaskToggle = async (taskId, subtaskIndex) => {
    if (updatingSubtaskRef.current) return;

    const currentTask = tasks.find(
      (task) => task._id === taskId
    );

    if (!currentTask) return;

    const previousSubtasks = currentTask.subtasks || [];

    const updatedSubtasks = previousSubtasks.map(
      (subtask, index) => ({
        ...subtask,
        completed:
          index === subtaskIndex
            ? !subtask.completed
            : subtask.completed
      })
    );

   
    updatingSubtaskRef.current = true;
    setUpdatingSubtask(`${taskId}-${subtaskIndex}`);
    setError("");

   
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task._id === taskId
          ? {
              ...task,
              subtasks: updatedSubtasks
            }
          : task
      )
    );

    try {
      const response = await API.put(
        `/tasks/${taskId}`,
        {
          subtasks: updatedSubtasks
        }
      );

    
      if (response.data.task) {
        setTasks((previousTasks) =>
          previousTasks.map((task) =>
            task._id === taskId
              ? response.data.task
              : task
          )
        );
      }

    
      onTaskChanged?.();
    } catch (err) {
      console.error("Subtask update error:", err);

    
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === taskId
            ? {
                ...task,
                subtasks: previousSubtasks
              }
            : task
        )
      );

      setError(
        err.response?.data?.message ||
        "Unable to save subtask. Please try again."
      );
    } finally {
      updatingSubtaskRef.current = false;
      setUpdatingSubtask(null);
    }
  };

  
  const getSubtaskProgress = (subtasks = []) => {
    if (subtasks.length === 0) {
      return {
        completed: 0,
        percentage: 0
      };
    }

    const completed = subtasks.filter(
      (subtask) => subtask.completed
    ).length;

    return {
      completed,
      percentage: Math.round(
        (completed / subtasks.length) * 100
      )
    };
  };

  return (
    <section className="task-section">

      <div className="task-section-header">
        <h2>My Tasks</h2>
        <span>{tasks.length} tasks</span>
      </div>


      <div className="task-filters">

        <input
          type="text"
          placeholder="Search tasks by title or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="dueDate">Due Date</option>
        </select>

      </div>

      {error && (
        <p className="error-message">{error}</p>
      )}

      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (

        <div className="empty-state">
          <h3>No tasks found</h3>
          <p>Try changing your search or filter settings.</p>
        </div>

      ) : (

        <div className="task-list">

          {tasks.map((task) => {
            const progress = getSubtaskProgress(
              task.subtasks || []
            );

            return (
              <div className="task-card" key={task._id}>

                <div className="task-card-top">
                  <h3>{task.title}</h3>

                  <span
                    className={`priority ${task.priority.toLowerCase()}`}
                  >
                    {task.priority}
                  </span>
                </div>

                {editingTaskId === task._id ? (

                  <form
                    className="edit-task-form"
                    onSubmit={(e) =>
                      handleUpdateTask(e, task._id)
                    }
                  >

                    <label>Task Title</label>
                    <input
                      type="text"
                      name="title"
                      value={editForm.title}
                      onChange={handleEditChange}
                      required
                    />

                    <label>Description</label>
                    <textarea
                      name="description"
                      value={editForm.description}
                      onChange={handleEditChange}
                      rows="3"
                    />

                    <label>Priority</label>
                    <select
                      name="priority"
                      value={editForm.priority}
                      onChange={handleEditChange}
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>

                    <label>Status</label>
                    <select
                      name="status"
                      value={editForm.status}
                      onChange={handleEditChange}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>

                    <label>Category</label>
                    <input
                      type="text"
                      name="category"
                      value={editForm.category}
                      onChange={handleEditChange}
                    />

                    <label>Due Date</label>
                    <input
                      type="date"
                      name="dueDate"
                      value={editForm.dueDate}
                      onChange={handleEditChange}
                    />

                    <div className="task-actions">

                      <button
                        type="submit"
                        className="edit-button"
                        disabled={editLoading}
                      >
                        {editLoading ? "Saving..." : "Save Changes"}
                      </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => setEditingTaskId(null)}
                      >
                        Cancel
                      </button>

                    </div>

                  </form>

                ) : (

                  <>

                    <p className="task-description">
                      {task.description ||
                        "No description provided."}
                    </p>

                    {/* Interactive subtasks */}
                    {task.subtasks?.length > 0 && (

                      <div className="task-subtasks">

                        <h4>Subtasks</h4>

                        <ul>
                          {task.subtasks.map((subtask, index) => {

                            const isUpdating =
                              updatingSubtask ===
                              `${task._id}-${index}`;

                            return (
                              <li key={subtask._id || index}>

                                <label className="subtask-item">

                                  <input
                                    type="checkbox"
                                    checked={Boolean(subtask.completed)}
                                    disabled={updatingSubtask !== null}
                                    onChange={() =>
                                      handleSubtaskToggle(
                                        task._id,
                                        index
                                      )
                                    }
                                  />

                                  <span
                                    className={
                                      subtask.completed
                                        ? "subtask-completed"
                                        : ""
                                    }
                                  >
                                    {subtask.title}
                                  </span>

                                  {isUpdating && (
                                    <small>Saving...</small>
                                  )}

                                </label>

                              </li>
                            );
                          })}
                        </ul>

                        {/* Progress bar */}
                        <div className="subtask-progress">

                          <div className="subtask-progress-header">
                            <span>Subtask Progress</span>
                            <span>{progress.percentage}%</span>
                          </div>

                          <div className="progress-track">
                            <div
                              className="progress-fill"
                              style={{
                                width: `${progress.percentage}%`
                              }}
                            />
                          </div>

                          <p>
                            {progress.completed} /{" "}
                            {task.subtasks.length} completed
                          </p>

                        </div>

                      </div>
                    )}

                    {/* Task information */}
                    <div className="task-details">
                      <span>Status: {task.status}</span>
                      <span>Category: {task.category}</span>
                    </div>

                    {task.dueDate && (
                      <p className="task-due-date">
                        Due:{" "}
                        {new Date(
                          task.dueDate
                        ).toLocaleDateString()}
                      </p>
                    )}

                    <div className="task-actions">

                      <button
                        className="edit-button"
                        onClick={() => handleEditClick(task)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => handleDeleteTask(task._id)}
                      >
                        Delete
                      </button>

                    </div>

                  </>
                )}

              </div>
            );
          })}

        </div>
      )}

    </section>
  );
};

export default TaskList;
