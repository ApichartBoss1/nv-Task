const { Task } = require("../models");

module.exports = {
  // GET ALL TASK
  async index(req, res) {
    try {
      const tasks = await Task.findAll();
      res.send(tasks);
    } catch (err) {
      res.status(500).send({
        error: "Cannot get tasks",
      });
    }
  },

  // CREATE TASK
  async create(req, res) {
    try {
      const task = await Task.create(req.body);
      res.send(task);
    } catch (err) {
      res.status(500).send({
        error: "Create task error",
      });
    }
  },

  // UPDATE TASK
  async put(req, res) {
    try {
      await Task.update(req.body, {
        where: {
          id: req.params.taskId,
        },
      });

      const task = await Task.findByPk(req.params.taskId);
      res.send(task);
    } catch (err) {
      res.status(500).send({
        error: "Update task error",
      });
    }
  },

  // DELETE TASK
  async remove(req, res) {
    try {
      const task = await Task.findByPk(req.params.taskId);

      if (!task) {
        return res.status(404).send({
          error: "Task not found",
        });
      }

      await task.destroy();

      res.send({
        message: "Delete success",
      });
    } catch (err) {
      res.status(500).send({
        error: "Delete task error",
      });
    }
  },

  // SHOW TASK
  async show(req, res) {
    try {
      const task = await Task.findByPk(req.params.taskId);

      res.send(task);
    } catch (err) {
      res.status(500).send({
        error: "Show task error",
      });
    }
  },
};
