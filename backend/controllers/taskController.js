import Task from "../models/Task.js";

export const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
      status,
      dueDate,
      category,
      subtasks
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required."
      });
    }

    const task = await Task.create({
      user: req.user._id,
      title: title.trim(),
      description,
      priority,
      status,
      dueDate,
      category,
      subtasks
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully!",
      task
    });

  } catch (error) {
    console.error("Create task error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while creating the task."
    });
  }
};



export const getTasks = async (req, res) => {
  try {
    const {
      search,
      status,
      priority,
      category,
      sort
    } = req.query;

    const filter = {
      user: req.user._id
    };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    if (status) {
      filter.status = status;
    }

    if (priority) {
      filter.priority = priority;
    }

    if (category) {
      filter.category = category;
    }

    let sortOption = { createdAt: -1 };

    if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    } else if (sort === "dueDate") {
      sortOption = { dueDate: 1 };
    }

    const tasks = await Task.find(filter).sort(sortOption);

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks
    });

  } catch (error) {
    console.error("Get tasks error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching tasks."
    });
  }
};




export const updateTask = async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
      status,
      dueDate,
      category,
      subtasks
    } = req.body;

    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found."
      });
    }

    if (title !== undefined) task.title = title.trim();
    if (description !== undefined) task.description = description;
    if (priority !== undefined) task.priority = priority;
    if (status !== undefined) task.status = status;
    if (dueDate !== undefined) task.dueDate = dueDate;
    if (category !== undefined) task.category = category;
    if (subtasks !== undefined) task.subtasks = subtasks;

    const updatedTask = await task.save();

    res.status(200).json({
      success: true,
      message: "Task updated successfully!",
      task: updatedTask
    });

  } catch (error) {
    console.error("Update task error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while updating the task."
    });
  }
};



export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully!"
    });

  } catch (error) {
    console.error("Delete task error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong while deleting the task."
    });
  }
};


export const getTaskStats = async (req, res) => {
  try {
    const totalTasks = await Task.countDocuments({
      user: req.user._id
    });

    
    const completedTasks = await Task.countDocuments({
      user: req.user._id,
      status: "Completed"
    });

   
    const pendingTasks = await Task.countDocuments({
      user: req.user._id,
      status: "Pending"
    });

    const inProgressTasks = await Task.countDocuments({
      user: req.user._id,
      status: "In Progress"
    });

   
    const completionRate = totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

    res.status(200).json({
      success: true,
      statistics: {
        totalTasks,
        completedTasks,
        pendingTasks,
        inProgressTasks,
        completionRate
      }
    });

  } catch (error) {
    console.error("Dashboard statistics error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics."
    });
  }
};
