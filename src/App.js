import "./App.css";

import { useReducer, useState, useEffect } from "react";
function todoReducer(state, action) {
  if (action.type === "taskinput") {
    return { ...state, task: action.data };
  } else if (action.type === "task_list_modification") {
    if (action.operation === "addTask") {
      return { ...state, taskList: [...state.taskList, state.task] };
    }
    if (action.operation === "removeTask") {
      const data = state.taskList.filter(
        (item, index) => index !== action.index
      );
      return { ...state, taskList: data };
    }
    if (action.operation === "updateTaskList") {
      const obj = [...state.taskList];
      obj[action.index] = action.data;

      return { ...state, taskList: obj };
    }
  } else if (action.type === "updated_id_selection") {
    return { ...state, updateId: action.index };
  }
}

function App() {
  const [state, dispatch] = useReducer(todoReducer, {
    task: "",
    taskList: [],
    updateId: null,
  });
  return (
    <div className="App">
      <input
        style={{ height: "30px", border: "1px solid #8888885e" }}
        name="todo"
        value={state.task}
        onChange={(e) => dispatch({ type: "taskinput", data: e.target.value })}
      ></input>
      <button
        style={{ height: "30px", border: "none", borderRadius: "4px" }}
        onClick={() =>
          dispatch({
            type: "task_list_modification",
            operation: "addTask",
          })
        }
      >
        Add My Tasks
      </button>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: "#452222",
          color: "white",
          gap: "10px",
          placeContent: "center",
          placeItems: "center",
        }}
      >
        {state.taskList &&
          state.taskList.map((item, index) =>
            state.updateId === index ? (
              <div>
                <input
                  style={{ height: "30px", border: "1px solid #8888885e" }}
                  name="todo"
                  value={item}
                  onChange={(e) =>
                    dispatch({
                      type: "task_list_modification",
                      index,
                      data: e.target.value,
                      operation: "updateTaskList",
                    })
                  }
                ></input>
                <button
                  onClick={() =>
                    dispatch({ type: "updated_id_selection", index: null })
                  }
                >
                  OK
                </button>
              </div>
            ) : (
              <div
                key={index}
                style={{
                  width: "inherit",
                  position: "relative",
                  display: "flex",
                  placeItems: "center",
                }}
              >
                <span
                  style={{
                    padding: "10px",
                    background: "aliceblue",
                    width: "fit-content",
                    borderRadius: "10px",
                    color: "black",
                    minWidth: "250px",
                    display: "block",
                  }}
                >
                  {item}
                </span>
                <div
                  style={{ position: "absolute", right: "0" }}
                  onClick={() =>
                    dispatch({
                      type: "task_list_modification",
                      operation: "removeTask",
                      index,
                    })
                  }
                >
                  <span
                    style={{ fontSize: "22px", color: "black" }}
                    class="material-symbols-outlined"
                  >
                    delete
                  </span>
                </div>
                <div
                  style={{ position: "absolute", right: "30px" }}
                  onClick={() =>
                    dispatch({
                      type: "updated_id_selection",
                      index,
                    })
                  }
                >
                  <span
                    style={{ fontSize: "22px", color: "black" }}
                    class="material-symbols-outlined"
                  >
                    update
                  </span>
                </div>
              </div>
            )
          )}
      </div>
    </div>
  );
}

export default App;
