const tasks = [
  {
    id: 1,
    title: "Design dashboard",
    status: "pending"
  },
  {
    id: 2,
    title: "Create user interface",
    status: "completed"
  },
  {
    id: 3,
    title: "Review project documentation",
    status: "pending"
  }
];

function getTasks() {
  return tasks;
}

function getCompletedTasks() {
  return tasks.filter(
    task => task.status === "completed"
  );
}

console.log("TaskBridge");
console.log(getTasks());
console.log(getCompletedTasks());
