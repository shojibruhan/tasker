import React, { useState } from "react";
import defaultTask from "../database/db";
import NoTaskFound from "../tasks/NoTaskFound";
import AddTaskModal from "./AddTaskModal";
import ConfirmModal from "./ConfirmModal";
import SearchTask from "./SearchTask";
import TaskAction from "./TaskAction";
import TaskList from "./TaskList";

const TaskBoard2 = () => {
  const [tasks, setTasks] = useState(defaultTask);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [taskToUpdate, setTaskToUpdate] = useState(null);
  const [confirmModal, setConfirmModal] = useState(false);

  // create task
  const handleAddTask = (newTask, isAdd) => {
    if (isAdd) {
      setTasks([...tasks, newTask]);
    } else {
      const updatedTask = tasks.map((task) => {
        if (task.id === newTask.id) {
          return newTask;
        }
        return task;
      });
      setTasks(updatedTask);
      console.log("testing update");
    }

    console.log("Add Task", newTask);
    setShowAddTaskModal(false);
  };

  // Edit a task
  const handleEditTask = (taskId) => {
    // console.log(task);
    const task = tasks.find((task) => task.id === taskId);
    console.log("handleEditTask: ", task);
    setTaskToUpdate(task);
    setShowAddTaskModal(true);
  };

  // delete a task
  const handleDeleteTask = (taskId) => {
    const task = tasks.filter((task) => task.id !== taskId);
    // console.log(task);
    setTasks(task);
  };

  // delete all task
  const handleDeleteAllTask = () => {
    console.log("Delete All Task");
    // const ok = window.confirm("Are you sure you want to delete all tasks?");
    // if (!ok) return;
    // tasks.length = 0;
    // setTasks([...tasks]);
    // setTasks([...tasks, null]);
    // setConfirmModal(true);
    setTasks([]);
    setConfirmModal(false);
  };

  // change faourite option
  const handleFavourite = (taskId) => {
    const newTask = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, isFavorite: !task.isFavorite };
      } else {
        return task;
      }
    });
    // console.log(changedTask);

    // setTasks(changedTask);
    // another way
    // const taskIndex = tasks.findIndex((task) => task.id === taskId);
    // const newTask = [...tasks];
    // console.log(newTask[taskIndex].isFavorite);
    // newTask[taskIndex].isFavorite = !newTask[taskIndex].isFavorite;
    // console.log(newTask[taskIndex].isFavorite);
    // console.log(newTask[taskIndex].isFavorite);
    setTasks(newTask);
  };

  // search items
  const handleSearch = (text) => {
    console.log(text);
    const searchedItem = tasks.filter((task) =>
      task.title.toLowerCase().includes(text.toLowerCase())
    );
    setTasks(searchedItem);
  };

  return (
    <section className="mb-20" id="tasks">
      {showAddTaskModal && (
        <AddTaskModal
          onClose={() => setShowAddTaskModal(false)}
          onSave={handleAddTask}
          taskToUpdate={taskToUpdate}
        />
      )}
      {confirmModal && (
        <ConfirmModal
          onConfirmDelete={handleDeleteAllTask}
          closeModal={() => setConfirmModal(false)}
        />
      )}
      <div className="container">
        <div className="p-2 flex justify-end">
          <SearchTask onSearch={handleSearch} />
        </div>

        <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
          <TaskAction
            onAddTask={() => setShowAddTaskModal(true)}
            onDeleteAllTask={() => setConfirmModal(true)}
          />
          {tasks.length > 0 ? (
            <TaskList
              tasks={tasks}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onFav={handleFavourite}
            />
          ) : (
            <NoTaskFound />
          )}
        </div>
      </div>
    </section>
  );
};

export default TaskBoard2;
