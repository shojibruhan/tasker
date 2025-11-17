import React, { useState } from "react";
import defaultTask from "../database/db";
import AddTaskModal from "./AddTaskModal";
import SearchTask from "./SearchTask";
import TaskAction from "./TaskAction";
import TaskList from "./TaskList";

const TaskBoard2 = () => {
  const [tasks, setTasks] = useState(defaultTask);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const handleAddTask = (newTask) => {
    console.log("Add Task", newTask);
    setTasks([...tasks, newTask]);
    setShowAddTaskModal(false);
  };
  const handleDeleteAllTask = () => {
    console.log("Delete All Task");
  };
  return (
    <section className="mb-20" id="tasks">
      {showAddTaskModal && <AddTaskModal onSave={handleAddTask} />}
      <div className="container">
        <div className="p-2 flex justify-end">
          <SearchTask />
        </div>

        <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
          <TaskAction
            onAddTask={() => setShowAddTaskModal(true)}
            onDeleteAllTask={handleDeleteAllTask}
          />
          <TaskList tasks={tasks} />
        </div>
      </div>
    </section>
  );
};

export default TaskBoard2;
