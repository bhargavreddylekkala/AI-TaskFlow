
import { useState } from "react";
import API from "../services/api";

const TaskForm = ({ onTaskCreated }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    category: "General",
    dueDate: ""
  });

  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState("");
  const [aiMessage, setAiMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Generate task description using Gemini AI
  const handleGenerateDescription = async () => {
    setError("");
    setAiMessage("");

    if (!formData.title.trim()) {
      setError("Please enter a task title first.");
      return;
    }

    setAiLoading(true);

    try {
      const response = await API.post("/ai/generate", {
        title: formData.title,
        type: "description"
      });

      setFormData((previousData) => ({
        ...previousData,
        description: response.data.result
      }));

      setAiMessage("Description generated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to generate description. Please try again."
      );
    } finally {
      setAiLoading(false);
    }
  };

  // Create a new task
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setAiMessage("");
    setLoading(true);

    try {
      const response = await API.post("/tasks", formData);

      onTaskCreated(response.data.task);

      setFormData({
        title: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        category: "General",
        dueDate: ""
      });

      setAiMessage("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create task."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="task-form-section">
      <h2>Create New Task</h2>

      <form className="task-form" onSubmit={handleSubmit}>

        {error && (
          <p className="error-message">{error}</p>
        )}

        {aiMessage && (
          <p className="ai-success-message">{aiMessage}</p>
        )}

        <label>Task Title</label>

        <input
          type="text"
          name="title"
          placeholder="Enter task title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <div className="description-header">
          <label>Description</label>

          <button
            type="button"
            className="ai-generate-button"
            onClick={handleGenerateDescription}
            disabled={aiLoading || !formData.title.trim()}
          >
            {aiLoading
              ? "Generating..."
              : "Generate with AI"}
          </button>
        </div>

        <textarea
          name="description"
          placeholder="Describe your task or generate a description using AI"
          value={formData.description}
          onChange={handleChange}
          rows="4"
        />

        <div className="form-row">
          <div>
            <label>Priority</label>

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div>
            <label>Status</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        <label>Category</label>

        <input
          type="text"
          name="category"
          placeholder="e.g. Development, Personal"
          value={formData.category}
          onChange={handleChange}
        />

        <label>Due Date</label>

        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading || aiLoading}>
          {loading ? "Creating..." : "Create Task"}
        </button>

      </form>
    </section>
  );
};

export default TaskForm;
