import fs from "fs";
import { createNewFileIfDoesNotExist, getTasksFilePath } from "../lib/createNewFileIfDoesNotExist.js";
import chalk from "chalk";

/**
 * Deletes a task by its ID.
 *
 * This function removes the task with the specified ID from the tasks file.
 * It ensures the tasks file exists, validates the inputs, and updates the tasks file after deletion.
 *
 * @param {number} id - The ID of the task to be deleted.
 *
 * @example
 * deleteTask(1);
 * // Output: "Task with ID 1 deleted successfully."
 */
export function deleteTask(id) {
  createNewFileIfDoesNotExist();

  if (!id) {
    console.log(chalk.red("Error: Please provide a task ID"));
    return;
  }

  try {
    const tasksFilePath = getTasksFilePath();
    const data = JSON.parse(fs.readFileSync(tasksFilePath, "utf8"));

    if (!data.tasks[id]) {
      console.log(chalk.red(`Error: Task with ID ${id} not found`));
      return;
    }

    // Delete the task
    delete data.tasks[id];
    fs.writeFileSync(tasksFilePath, JSON.stringify(data, null, 2), "utf8");

    console.log(chalk.green(`Task with ID ${id} deleted successfully.`));
  } catch (error) {
    console.log(chalk.bgRed(error));
  }
}
