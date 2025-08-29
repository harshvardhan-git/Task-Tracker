import fs from "fs";
import { createNewFileIfDoesNotExist, getTasksFilePath } from "../lib/createNewFileIfDoesNotExist.js";
import chalk from "chalk";

/**
 * Updates the description of an existing task.
 *
 * This function updates the description of the task with the specified ID in the tasks file.
 * It ensures the tasks file exists, validates the inputs, and updates the task description.
 *
 * @param {number} id - The ID of the task to be updated.
 * @param {string} description - The new description for the task.
 *
 * @example
 * updateTask(1, "Finish the report by Friday");
 * // Output: "Task updated: Finish the report by Friday"
 */
export function updateTask(id, description) {
  createNewFileIfDoesNotExist();

  if (!id || !description) {
    console.log(chalk.red("Error: Please provide both task ID and description"));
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

    task.description = description;
    fs.writeFileSync(tasksFilePath, JSON.stringify(data, null, 2), "utf8");

    console.log(chalk.green(`Task updated: ${description}`));
  } catch (error) {
    console.log(chalk.bgRed(error));
  }
}
