import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import React, { useState } from "react";
import { createHomeStyles } from "@/assets/styles/home.style";
import useTheme from "@/hooks/useTheme";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const TodoInput = () => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  const addTodo = useMutation(api.todos.addTodo);
  const [newTodo, setNewTodo] = useState("");

  const handelAddTodo = async () => {
    if(newTodo.trim()){
        try {
            await addTodo({ text: newTodo.trim() });
            setNewTodo("");
        } catch (error) {
            console.log("Error adding the ToDo", error);
            Alert.alert("Error", "Failed to add todo");
        }
    }
  };
  
  return (
    <View style={homeStyles.inputSection}>
      <View style={homeStyles.inputWrapper}>
        <TextInput
          style={homeStyles.input}
          value={newTodo}
          onChangeText={setNewTodo}
          onSubmitEditing={handelAddTodo}
          multiline
          placeholder="what need to be done ?"
          placeholderTextColor={colors.textMuted}
        />
        <TouchableOpacity onPress={handelAddTodo} activeOpacity={0.8} disabled={!newTodo.trim()}>
          <LinearGradient
            colors={newTodo.trim() ? colors.gradients.primary : colors.gradients.muted}
            style={[homeStyles.addButton, !newTodo.trim() && homeStyles.addButtonDisabled]} >
            <Ionicons name="add" size={24} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TodoInput;
