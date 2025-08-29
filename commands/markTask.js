import fs from "fs";
import { createNewFileIfDoesNotExist, getTasksFilePath } from "../lib/createNewFileIfDoesNotExist.js";
import chalk from "chalk";

/**
 * Marks a task's status as 'in-progress' or 'done'.
 *
 * This function updates the status of the task with the specified ID in the tasks file.
 * It ensures the tasks file exists, validates the inputs, and updates the task status.
 *
 * @param {number} id - The ID of the task to be updated.
 * @param {string} status - The new status for the task ('in-progress' or 'done').
 *
 * @example
 * markTask(2, "done");
 * // Output: "Task with ID 2 marked as 'done'."
 */
export function markTask(id, status) {
  createNewFileIfDoesNotExist();

  if (!id || !status) {
    console.log(chalk.red("Error: Please provide both task ID and status"));
    return;
  }

  if (status !== "in-progress" && status !== "done") {
    console.log(chalk.red(`Error: Invalid status '${status}'. Use 'in-progress' or 'done'.`));
    return;
  }

  try {
    const tasksFilePath = getTasksFilePath();
    const data = JSON.parse(fs.readFileSync(tasksFilePath, "utf8"));

    const task = data.tasks[id];
    if (!task) {
      console.log(chalk.red(`Error: Task with ID ${id} not found`));
      return;
    }

    task.status = status;
    fs.writeFileSync(tasksFilePath, JSON.stringify(data, null, 2), "utf8");

    console.log(chalk.green(`Task with ID ${id} marked as '${status}'.`));
  } catch (error) {
    console.log(chalk.bgRed("Error updating task status:"), error.message);
  }
}
