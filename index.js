const express = require("express");

const app = express();
app.use(express.json());

let userId = 1;
let todoId = 1;

const users = [
  {
    id: 1,
    username: "john_doe",
    password: "hashed_password_here",
  },
];

const todos = [];

app.post("/register", function (req, res) {
  const { username, password } = req.body;

  try {
    if (!username || !password) {
      return res
        .status(400)
        .json({ error: "Please provide username and password" });
    }

    const alreadyRegisterUser = users.find(
      (user) => user.username === username,
    );

    if (alreadyRegisterUser) {
      return res.status(400).json({ error: "Username already exists" });
    }

    userId++;

    const newUser = {
      id: userId,
      username,
      password,
    };

    users.push(newUser);

    res.status(201).json({
      message: "User registered successfully",
      user: newUser,
    });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});
app.post("/login", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;
  try {
    if (!username || !password) {
      return res
        .status(400)
        .json({ error: "Please provide username and password" });
    }
    const existUser = users.find(
      (user) => username === user.username && password === user.password,
    );
    if (!existUser) {
      return res
        .status(400)
        .json({ error: "Username or password is incorrect" });
    }
    res.status(200).json({
      message: "Login successful",
      user: existUser,
    });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});
app.post("/create-todo/:userId", function (req, res) {
  const title = req.body.title;
  const description = req.body.description;
  const userId = parseInt(req.params.userId);
  try {
    if (!title || !description) {
      return res
        .status(400)
        .json({ error: "Please provide title and description" });
    }
    const checkUser = users.find((user) => user.id === userId);
    if (!checkUser) {
      return res.status(404).json({ error: "User not found" });
    }
    todoId++;
    const newTodo = {
      id: todoId,
      title,
      description,
      userId,
      completed: false,
      createdAt: new Date(),
    };
    todos.push(newTodo);
    res.status(201).json({
      message: "Todo created successfully",
      todo: newTodo,
    });
    ut("/update-todo/:todoId", function (req, res) {
      const title = req.body.title;
      const description = req.body.description;
      const completed = req.body.completed;
      const todoId = parseInt(req.params.todoId);
      try {
        const todoIndex = todos.findIndex((todo) => todo.id === todoId);
        if (todoIndex === -1) {
          return res.status(404).json({ error: "Todo not found" });
        }
        todos[todoIndex] = {
          ...todos[todoIndex],
          title: title || todos[todoIndex].title,
          description: description || todos[todoIndex].description,
          completed:
            completed !== undefined ? completed : todos[todoIndex].completed,
          updatedAt: new Date(),
        };
        res.status(200).json({
          message: "Todo updated successfully",
          todo: todos[todoIndex],
        });
      } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

    app.delete("/delete-todo/:todoId", function (req, res) {
      const todoId = parseInt(req.params.todoId);
      try {
        const todoIndex = todos.findIndex((todo) => todo.id === todoId);
        if (todoIndex === -1) {
          return res.status(404).json({ error: "Todo not found" });
        }
        const deletedTodo = todos.splice(todoIndex, 1);
        res.status(200).json({
          message: "Todo deleted successfully",
          todo: deletedTodo[0],
        });
      } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

    app.get("/todos", function (req, res) {
      try {
        res.status(200).json({
          message: "All todos retrieved",
          todos: todos,
        });
      } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

    app.get("/todos/:userId", function (req, res) {
      const userId = parseInt(req.params.userId);
      try {
        const userTodos = todos.filter((todo) => todo.userId === userId);
        res.status(200).json({
          message: "User todos retrieved",
          todos: userTodos,
        });
      } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

    app.get("/todo/:todoId", function (req, res) {
      const todoId = parseInt(req.params.todoId);
      try {
        const todo = todos.find((todo) => todo.id === todoId);
        if (!todo) {
          return res.status(404).json({ error: "Todo not found" });
        }
        res.status(200).json({
          message: "Todo retrieved",
          todo: todo,
        });
      } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
      }
      todo: updatedTodo;
    });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(3003, () => {
  console.log("Server running on port 3003");
});
