# 📋 Task Tracker CLI

> *Your terminal's new best friend for staying organized*

Tired of juggling mental sticky notes? This sleek CLI tool transforms your chaotic task list into an organized productivity machine. Add, update, delete, and track your way to getting things done - all from the comfort of your terminal!

---

## ✨ What Makes This Special

🎯 **Smart Task Management** - Add tasks with descriptions and smart status tracking  
✏️ **Lightning Updates** - Change task details faster than you can say "oops"  
🗑️ **Clean Deletion** - Remove completed or outdated tasks with surgical precision  
📊 **Filtered Views** - See exactly what you need, when you need it  
✅ **Progress Tracking** - Watch your tasks flow from idea to completion  

---

## 🛠️ What You'll Need

Before we dive in, make sure you have:
- **Node.js** (v14 or higher) - [Grab it here](https://nodejs.org/)
- **npm** (comes bundled with Node.js)

*Don't worry, if you're reading this, you probably already have these!*

---

## 🚀 Get Up and Running

**Ready to transform your productivity game? Let's do this:**

```bash
# 1️⃣ Clone this beauty
git clone <repository-url>
cd Task_Tracker1

# 2️⃣ Install the magic dependencies
npm install

# 3️⃣ Make it globally accessible
npm link

# 🎉 You're officially ready to rock!
```

---

## 🎮 Master the Commands

### 📝 **Creating Tasks** - *"Remember this brilliant idea!"*
```bash
# Basic task (defaults to 'todo')
task add "Finish the report"

# Task with status
task add "Review pull requests" "in-progress"
```
![Add Task](./Screenshots/Add%20Task.png)
*Watch your task appear like magic! ✨*

---

### ✏️ **Updating Tasks** - *"Actually, let me rephrase that..."*
```bash
task update 2 "Finish the report by Friday"
```
![Update Task](./Screenshots/Update%20Task.png)
*Perfect for when your brain gets more specific ideas!*

---

### 🗑️ **Deleting Tasks** - *"This one can disappear now"*
```bash
task delete 2
```
![Delete Task](./Screenshots/Delete%20Task.png)
*Poof! Gone like it never existed.*

---

### 📋 **Viewing Your Empire** - *"Show me what I've got cooking"*
```bash
# The full picture
task list

# Just the pending stuff
task list todo

# What's in motion
task list "in-progress"

# Victory lap time
task list done
```
![List Tasks](./Screenshots/List%20Tasks.png)
*Your personal task dashboard, terminal style!*

---

### ✅ **Marking Progress** - *"Level up this task!"*
```bash
# Started working on it
task mark 3 "in-progress"

# Mission accomplished!
task mark 3 "done"
```
![Mark Task](./Screenshots/Mark%20Task.png)
*Nothing beats that satisfaction of marking something done!*

---

## 🏗️ Under the Hood

Ever wonder how the sausage is made? Here's your peek behind the curtain:

```
Task_Tracker1/
├── 🚪 bin/
│   └── index.js          # Your CLI's front door
├── ⚙️ commands/
│   ├── addTask.js        # The task creator
│   ├── deleteTask.js     # The task destroyer
│   ├── listTasks.js      # The task revealer
│   ├── markTask.js       # The status updater
│   └── updateTask.js     # The task transformer
├── 💾 data/
│   └── tasks.json        # Where your tasks live
├── 🔧 lib/
│   └── createNewFileIfDoesNotExist.js # The helpful assistant
├── 📦 package.json       # Project DNA
└── 📖 README.md          # You are here!
```

---

## 🔍 What Your Data Looks Like

Curious about the format? Here's how your tasks are stored:

```json
{
  "nextId": 6,
  "tasks": {
    "2": {
      "id": 2,
      "description": "Finish the report",
      "status": "done"
    },
    "3": {
      "id": 3,
      "description": "Finish the task",
      "status": "in-progress"
    },
    "5": {
      "id": 5,
      "description": "Publish the task",
      "status": "in-progress"
    }
  }
}
```
*Clean, simple, and human-readable - just how we like it!*

---

## 🎯 Quick Reference Card

| I want to... | Command | Example |
|--------------|---------|---------|
| Add a new task | `task add "description" [status]` | `task add "Buy coffee" "todo"` |
| Update a task | `task update <id> "description"` | `task update 1 "Buy premium coffee"` |
| Delete a task | `task delete <id>` | `task delete 1` |
| See all tasks | `task list [status]` | `task list` or `task list done` |
| Update status | `task mark <id> "status"` | `task mark 1 "done"` |

**Status Options:** `todo` • `in-progress` • `done`

---

## 🤝 Join the Mission

Got ideas? Found a bug? Want to add that feature you've been dreaming about? **We'd love your help!**

The process is simple:
1. **Fork** this repository 🍴
2. **Create** your feature branch
3. **Commit** your awesome changes
4. **Push** to your branch
5. **Submit** a pull request with a smile 😊

*Every contribution makes this tool better for everyone!*

---

## 📄 License & Legal Stuff

This project is licensed under the **ISC License**. Check out the [LICENSE](./LICENSE) file for all the legal details.

*Translation: Use it, modify it, share it - just don't blame us if your productivity skyrockets!*

---

*Now stop reading and start tasking! Your future organized self will thank you.* 🚀✨