import React, { useState } from "react";

function App() {
  const [goals, setGoals] = useState([]);
  const [goalText, setGoalText] = useState("");
  const [taskText, setTaskText] = useState("");
  const [selectedGoal, setSelectedGoal] = useState("");

  function addGoal() {
    if (goalText.trim() === "") {
      alert("Please type a goal first.");
      return;
    }

    const newGoal = {
      id: Date.now(),
      title: goalText,
      tasks: []
    };

    setGoals([...goals, newGoal]);
    setGoalText("");
  }

  function addTask() {
    if (selectedGoal === "") {
      alert("Please choose a goal first.");
      return;
    }

    if (taskText.trim() === "") {
      alert("Please type a task first.");
      return;
    }

    const updatedGoals = goals.map(function(goal) {
      if (goal.id.toString() === selectedGoal) {
        const newTask = {
          id: Date.now(),
          text: taskText,
          completed: false
        };

        return {
          ...goal,
          tasks: [...goal.tasks, newTask]
        };
      }

      return goal;
    });

    setGoals(updatedGoals);
    setTaskText("");
  }

  function completeTask(goalId, taskId) {
    const updatedGoals = goals.map(function(goal) {
      if (goal.id === goalId) {
        const updatedTasks = goal.tasks.map(function(task) {
          if (task.id === taskId) {
            return {
              ...task,
              completed: !task.completed
            };
          }

          return task;
        });

        return {
          ...goal,
          tasks: updatedTasks
        };
      }

      return goal;
    });

    setGoals(updatedGoals);
  }

  function deleteGoal(goalId) {
    const newGoals = goals.filter(function(goal) {
      return goal.id !== goalId;
    });

    setGoals(newGoals);
  }

  function getTotalTasks() {
    let total = 0;

    goals.forEach(function(goal) {
      total = total + goal.tasks.length;
    });

    return total;
  }

  function getCompletedTasks() {
    let total = 0;

    goals.forEach(function(goal) {
      goal.tasks.forEach(function(task) {
        if (task.completed === true) {
          total = total + 1;
        }
      });
    });

    return total;
  }

  function getProgressPercent() {
    const totalTasks = getTotalTasks();

    if (totalTasks === 0) {
      return 0;
    }

    return Math.round((getCompletedTasks() / totalTasks) * 100);
  }

  return (
    <div className="page">
      <header className="top">
        <h1>Personal Goal Tracker</h1>
        <p>This simple app helps users add goals, add tasks, and track progress.</p>
      </header>

      <main className="container">
        <section className="card">
          <h2>Add a Goal</h2>
          <p>Type a goal you want to work on.</p>

          <input
            type="text"
            placeholder="Example: Finish my web app module"
            value={goalText}
            onChange={function(event) {
              setGoalText(event.target.value);
            }}
          />

          <button onClick={addGoal}>Add Goal</button>
        </section>

        <section className="card">
          <h2>Add a Task</h2>
          <p>Choose a goal and add a task under it.</p>

          <select
            value={selectedGoal}
            onChange={function(event) {
              setSelectedGoal(event.target.value);
            }}
          >
            <option value="">Choose a goal</option>
            {goals.map(function(goal) {
              return (
                <option key={goal.id} value={goal.id}>
                  {goal.title}
                </option>
              );
            })}
          </select>

          <input
            type="text"
            placeholder="Example: Create the React project"
            value={taskText}
            onChange={function(event) {
              setTaskText(event.target.value);
            }}
          />

          <button onClick={addTask}>Add Task</button>
        </section>

        <section className="card">
          <h2>Progress Dashboard</h2>
          <p>This is the extra dynamic section for the stretch challenge.</p>

          <div className="stats">
            <div>
              <h3>{goals.length}</h3>
              <p>Total Goals</p>
            </div>

            <div>
              <h3>{getTotalTasks()}</h3>
              <p>Total Tasks</p>
            </div>

            <div>
              <h3>{getCompletedTasks()}</h3>
              <p>Completed Tasks</p>
            </div>

            <div>
              <h3>{getProgressPercent()}%</h3>
              <p>Progress</p>
            </div>
          </div>
        </section>

        <section className="card">
          <h2>My Goals</h2>

          {goals.length === 0 ? (
            <p>No goals have been added yet.</p>
          ) : (
            goals.map(function(goal) {
              return (
                <div className="goal" key={goal.id}>
                  <div className="goal-title-row">
                    <h3>{goal.title}</h3>
                    <button className="deleteButton" onClick={function() {
                      deleteGoal(goal.id);
                    }}>
                      Delete Goal
                    </button>
                  </div>

                  {goal.tasks.length === 0 ? (
                    <p>No tasks added yet.</p>
                  ) : (
                    <ul>
                      {goal.tasks.map(function(task) {
                        return (
                          <li key={task.id}>
                            <label>
                              <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={function() {
                                  completeTask(goal.id, task.id);
                                }}
                              />

                              <span className={task.completed ? "done" : ""}>
                                {task.text}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
