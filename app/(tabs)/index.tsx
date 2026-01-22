import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import TodoItem from "../../components/TodoItem";
import { Colors } from "../../constants/colors";

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

type Filter = "all" | "active" | "done";

const STORAGE_KEY = "@todo_list";

export default function TodoScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    loadTodos();
  }, []);

  const saveTodos = async (data: Todo[]) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const loadTodos = async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) setTodos(JSON.parse(data));
  };

  const addTodo = () => {
    if (!text.trim()) return;

    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      done: false,
    };

    const newList = [newTodo, ...todos];
    setTodos(newList);
    saveTodos(newList);
    setText("");
  };

  const toggleTodo = (id: string) => {
    const newList = todos.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t,
    );
    setTodos(newList);
    saveTodos(newList);
  };

  const deleteTodo = (id: string) => {
    const newList = todos.filter((t) => t.id !== id);
    setTodos(newList);
    saveTodos(newList);
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  const doneCount = todos.filter((t) => t.done).length;

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.title}>📋 Todo List</Text>
      <Text style={styles.subtitle}>
        {doneCount} / {todos.length} selesai
      </Text>

      {/* INPUT */}
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Tambah tugas baru..."
          value={text}
          onChangeText={setText}
          style={styles.input}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTodo}>
          <Text style={styles.addText}>＋</Text>
        </TouchableOpacity>
      </View>

      {/* FILTER */}
      <View style={styles.filterBox}>
        {["all", "active", "done"].map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setFilter(f as Filter)}
            style={[styles.filterBtn, filter === f && styles.filterActive]}
          >
            <Text style={styles.filterText}>{f.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* LIST */}
      <FlatList
        data={filteredTodos}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>Belum ada tugas 😴</Text>
        }
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onToggle={() => toggleTodo(item.id)}
            onDelete={() => deleteTodo(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: Colors.text,
  },
  subtitle: {
    textAlign: "center",
    color: Colors.gray,
    marginBottom: 15,
  },
  inputBox: {
    flexDirection: "row",
    marginBottom: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 15,
  },
  addBtn: {
    backgroundColor: Colors.primary,
    width: 50,
    marginLeft: 10,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  addText: { color: "#fff", fontSize: 24 },
  filterBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  filterBtn: {
    flex: 1,
    padding: 8,
    marginHorizontal: 4,
    borderRadius: 10,
    backgroundColor: "#eee",
    alignItems: "center",
  },
  filterActive: {
    backgroundColor: Colors.primary,
  },
  filterText: {
    fontWeight: "bold",
    color: "#000",
  },
  empty: {
    textAlign: "center",
    marginTop: 30,
    color: <Colors className="gray"></Colors>,
  },
});
