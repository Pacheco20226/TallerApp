import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const FILTERS = ["Todas", "Activas", "Completadas"];

const PRIORITY_COLORS = {
  alta: "#ff6b6b",
  media: "#ffd166",
  baja: "#06d6a0",
};

const MAX_CHAR = 100;

export default function TodoApp() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Diseñar la arquitectura del proyecto", done: false, priority: "alta" },
    { id: 2, text: "Revisar el código del sprint anterior", done: true, priority: "media" },
    { id: 3, text: "Documentar los endpoints de la API", done: false, priority: "baja" },
  ]);

  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("media");
  const [filter, setFilter] = useState("Todas");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [charCount, setCharCount] = useState(0);

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: input.trim(), done: false, priority },
    ]);
    setInput("");
    setCharCount(0);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const filtered = tasks.filter((t) => {
    if (filter === "Activas") return !t.done;
    if (filter === "Completadas") return t.done;
    return true;
  });

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskFlow</Text>
      <Text style={styles.subtitle}>
        {remaining} {remaining === 1 ? "tarea pendiente" : "tareas pendientes"}
      </Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          placeholder="Nueva tarea..."
          placeholderTextColor="#999"
          onChangeText={(text) => {
            if (text.length <= MAX_CHAR) {
              setInput(text);
              setCharCount(text.length);
            }
          }}
          onSubmitEditing={addTask}
        />
        <TouchableOpacity onPress={addTask} style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.charCount}>
        {charCount} / {MAX_CHAR}
      </Text>

      <View style={styles.priorityContainer}>
        {Object.keys(PRIORITY_COLORS).map((key) => (
          <TouchableOpacity
            key={key}
            onPress={() => setPriority(key)}
            style={[
              styles.priorityButton,
              {
                backgroundColor:
                  priority === key ? PRIORITY_COLORS[key] : "#fff",
              },
            ]}
          >
            <Text
              style={{
                color:
                  priority === key ? "#fff" : PRIORITY_COLORS[key],
                fontWeight: "bold",
              }}
            >
              {key}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.filterContainer}>
        {FILTERS.map((f) => (
          <TouchableOpacity key={f} onPress={() => setFilter(f)}>
            <Text
              style={{
                color: filter === f ? "#6C63FF" : "#888",
                fontWeight: "bold",
              }}
            >
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={[
              styles.taskContainer,
              { borderLeftColor: PRIORITY_COLORS[item.priority] },
            ]}
          >
            <TouchableOpacity
              onPress={() => toggleTask(item.id)}
              style={styles.checkbox}
            >
              {item.done && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>

            <Text
              style={[
                styles.taskText,
                { textDecorationLine: item.done ? "line-through" : "none" },
              ]}
            >
              {item.text}
            </Text>

            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.delete}>×</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f8",
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1e1e2f",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: "#6C63FF",
    paddingHorizontal: 15,
    justifyContent: "center",
    borderRadius: 8,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  charCount: {
    fontSize: 12,
    color: "#888",
    textAlign: "right",
    marginBottom: 10,
  },
  priorityContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  priorityButton: {
    flex: 1,
    padding: 8,
    marginHorizontal: 4,
    borderRadius: 20,
    alignItems: "center",
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15,
  },
  taskContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 5,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#6C63FF",
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  checkmark: {
    color: "#6C63FF",
    fontWeight: "bold",
  },
  taskText: {
    flex: 1,
    fontSize: 15,
  },
  delete: {
    color: "#ff6b6b",
    fontSize: 20,
  },
});