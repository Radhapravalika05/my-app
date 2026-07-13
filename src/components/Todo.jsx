import { useState } from "react";

import {
  Container,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  IconButton,
  Box,
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function Todo() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  // Add or Update Todo
  const handleSubmit = () => {
    if (text.trim() === "") return;

    if (editId !== null) {
      const updatedTodos = todos.map((todo) =>
        todo.id === editId ? { ...todo, text: text } : todo,
      );

      setTodos(updatedTodos);
      setEditId(null);
    } else {
      const newTodo = {
        id: Date.now(),
        text: text,
        completed: false,
      };

      setTodos([...todos, newTodo]);
    }

    setText("");
  };

  // Delete Todo
  const handleDelete = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
  };

  // Toggle Complete
  const handleComplete = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    );

    setTodos(updatedTodos);
  };

  // Edit Todo
  const handleEdit = (todo) => {
    setText(todo.text);
    setEditId(todo.id);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 8
    }}>
      <Typography variant="h3" sx={{borderBlock:"10px"}} align="center" gutterBottom>
        My Todos
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          mb: 3,
        }}
      >
        <TextField

          fullWidth
          placeholder="ADD YOUR TODO"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <Button variant="contained" sx={{ width: 140 }} onClick={handleSubmit}>
          {editId ? "UPDATE" : "ADD"}
        </Button>
      </Box>

      <List>
        {todos.map((todo) => (
          <ListItem
            key={todo.id}
            divider
            secondaryAction={
              <>
                <IconButton onClick={() => handleComplete(todo.id)}>
                  <CheckCircleIcon
                    color={todo.completed ? "success" : "disabled"}
                  />
                </IconButton>

                <IconButton onClick={() => handleEdit(todo)}>
                  <EditIcon />
                </IconButton>

                <IconButton onClick={() => handleDelete(todo.id)}>
                  <DeleteIcon color="error" />
                </IconButton>
              </>
            }
          >
            <Typography
              sx={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.text}
            </Typography>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
