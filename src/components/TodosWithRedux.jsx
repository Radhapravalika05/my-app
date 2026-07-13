import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  addTodo,
  deleteTodo,
  toggleTodo,
  editTodo,
} from "../features/todoSlice";

import {
  Button,
  Container,
  TextField,
  Typography,
  List,
  ListItem,
  IconButton,
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function Todos() {
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  const dispatch = useDispatch();

  const todos = useSelector((state) => state.todo.todos);

  const handleSubmit = () => {
    if (text.trim() === "") return;

    if (editId) {
      dispatch(
        editTodo({
          id: editId,
          text,
        })
      );

      setEditId(null);
    } else {
      dispatch(addTodo(text));
    }

    setText("");
  };

  const handleEdit = (todo) => {
    setText(todo.text);
    setEditId(todo.id);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>

      <Typography
        variant="h2"
        align="center"
        gutterBottom
      >
        My Todos
      </Typography>

      <div
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        <TextField
          fullWidth
          placeholder="ADD YOUR TODO"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <Button
          variant="contained"
          onClick={handleSubmit}
        >
          {editId ? "UPDATE" : "ADD"}
        </Button>
      </div>

      <List>

        {todos.map((todo) => (

          <ListItem
            key={todo.id}
            secondaryAction={
              <>
                <IconButton
                  onClick={() =>
                    dispatch(toggleTodo(todo.id))
                  }
                >
                  <CheckCircleIcon
                    color={
                      todo.completed
                        ? "success"
                        : "disabled"
                    }
                  />
                </IconButton>

                <IconButton
                  onClick={() =>
                    handleEdit(todo)
                  }
                >
                  <EditIcon color="action" />
                </IconButton>

                <IconButton
                  onClick={() =>
                    dispatch(deleteTodo(todo.id))
                  }
                >
                  <DeleteIcon color="error" />
                </IconButton>
              </>
            }
          >
            <Typography
              sx={{
                textDecoration: todo.completed
                  ? "line-through"
                  : "none",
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

