import fs from "fs";
import { getTasksFilePath } from "../lib/createNewFileIfDoesNotExist.js";
import chalk from "chalk";

/**
 * Lists all tasks or filters them by the specified status.
 *
 * This function reads the tasks file, filters tasks by the provided status (if any),
 * sorts them by ID, and displays them in a readable format. It also shows a summary
 * of the total number of tasks and their breakdown by status.
 *
 * @param {string} [status] - The status to filter tasks by (e.g., "todo" or "in-progress").
 *
 * @example
 * listTasks();
 * // Output: All tasks
 *
 * listTasks("todo");
 * // Output: Tasks with status "todo"
 */
export function listTasks(status) {
  try {
    const tasksFilePath = getTasksFilePath();
    const data = JSON.parse(fs.readFileSync(tasksFilePath, "utf8"));

    const tasks = Object.values(data.tasks);

    // Filter tasks by status if provided
    const filteredTasks = status
      ? tasks.filter((task) => task.status === status)
      : tasks;

    if (filteredTasks.length === 0) {
      console.log(
        chalk.yellow(
          status
            ? `No tasks found with status '${status}'.`
            : "No tasks found."
        )
      );
      return;
    }

    // Sort tasks by ID
    filteredTasks.sort((a, b) => a.id - b.id);

    console.log(chalk.green("Listing tasks:"));
    console.table(
      filteredTasks.map(({ id, description, status }) => ({
        ID: id,
        Description: description,
        Status: status,
      }))
    );

    // Display a summary
    const summary = tasks.reduce(
      (acc, task) => {
        acc[task.status] = (acc[task.status] || 0) + 1;
        return acc;
      },
      { total: tasks.length }
    );

    console.log(chalk.blue("\nTask Summary:"));
    console.table(summary);
  } catch (error) {
    console.log(chalk.bgRed("Error reading tasks file:"), error.message);
  }
}
