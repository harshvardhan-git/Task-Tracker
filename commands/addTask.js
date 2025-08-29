import fs from "fs";
import { createNewFileIfDoesNotExist, getTasksFilePath } from "../lib/createNewFileIfDoesNotExist.js";
import chalk from "chalk";

/**
 * Adds a new task to the tasks file.
 *
 * This function adds a new task with the provided description and optional status to the tasks file.
 * It ensures the tasks file exists, validates the inputs, and updates the tasks file with the new task.
 *
 * @param {string} description - The description of the task to be added.
 * @param {string} [status="todo"] - The status of the task, either "todo" or "in-progress".
 *
 * @example
 * addTask("Finish the report", "in-progress");
 * // Output: "Task added: Finish the report [in-progress]"
 */
export function addTask(description, status = "todo") {
  createNewFileIfDoesNotExist();

  if (!description) {
    console.log(chalk.red("Error: Please enter a task description"));
    return;
  }

  if (status !== "todo" && status !== "in-progress") {
    console.log(chalk.red(`Error: Invalid status '${status}'. Use 'todo' or 'in-progress'.`));
    return;
  }

  try {
    const tasksFilePath = getTasksFilePath();
    const data = JSON.parse(fs.readFileSync(tasksFilePath, "utf8"));

    const newTask = {
      id: data.nextId,
      description,
      status,
    };

    // Add the new task to the tasks object
    data.tasks[data.nextId] = newTask;

    // Increment the nextId
    data.nextId += 1;

    // Write the updated data back to the file
    fs.writeFileSync(tasksFilePath, JSON.stringify(data, null, 2), "utf8");

    console.log(chalk.green(`Task added: ${description} [${status}]`));
  } catch (error) {
    console.log(chalk.bgRed(error));
  }
}
