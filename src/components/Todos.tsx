import { useState } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';

import NewTodo from './New-Todo';
import TodoList from './Todo-List';
import EmptyTodos from './Empty-Todos';
import TodoButton from './Todo-Button';

type Todo = {
    name: string;
    category: string;
    priority: "LOW" | "MEDIUM" | "HIGH"
}

const defaultTodo:Todo = {
    name: "Finish SWE6130 Exam",
    category: "SCHOOL",
    priority: "HIGH",
}

export default function Todos() {
    const [todos, setTodos] = useState<Todo[]>([defaultTodo]);
    const [isAdding, setIsAdding] = useState<boolean>(false);

    function handleAddTodo(todo: Todo) {
        setTodos(prev => [...prev, todo]);
        setIsAdding(false);
    }

    function toggleButton(){
        return setIsAdding(prev => !prev);
    }

    function _renderUI(){
        if(isAdding) 
            return <NewTodo onSubmit={handleAddTodo}/>
        else if(todos.length > 0)
            return <TodoList todos={todos} />
        return <EmptyTodos />
    }

    return (
        <ScrollView 
            showsVerticalScrollIndicator={false} 
            contentContainerStyle={styles.container}
        >
            <Text style={styles.title}>
                {isAdding ? "New Todo" : "My Todos"}
            </Text>

            {_renderUI()}

            <TodoButton 
                isAdding={isAdding}
                onPress={toggleButton} 
            />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        gap: 24,
        padding: 24,
        position: "relative",
    },
    title: {
        fontSize: 28,
        fontWeight: "600",
    },
});
