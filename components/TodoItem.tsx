import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

type Props = {
  item: Todo;
  onToggle: () => void;
  onDelete: () => void;
};

export default function TodoItem({ item, onToggle, onDelete }: Props) {
  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={onToggle} style={styles.left}>
        <View style={[styles.checkbox, item.done && styles.checked]} />
        <Text style={[styles.text, item.done && styles.done]}>{item.text}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onDelete}>
        <Text style={styles.delete}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    padding: 14,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.primary,
    marginRight: 10,
  },
  checked: {
    backgroundColor: Colors.primary,
  },
  text: {
    color: Colors.text,
    fontSize: 16,
  },
  done: {
    textDecorationLine: "line-through",
    opacity: 0.5,
  },
  delete: {
    color: Colors.danger,
    fontSize: 18,
  },
});
