import { View, Text, StyleSheet } from 'react-native';

interface Props {
    todos: {
        name: string;
        category: string;
        priority: "LOW" | "MEDIUM" | "HIGH"
    }[]
}

export default function TodoList({todos}:Props) {
    return (
        <View style={styles.container}>
           {todos.map((todo, index) => {
                const priority = todo.priority;
                const badgeColor = priority === "HIGH" ? "red" : priority === "MEDIUM" ? "blue" : "orange";
                return (
                    <View key={index} style={styles.card}>
                        <View style={styles.cardStack}>
                            <Text style={styles.cardTitle}>{todo.name}</Text>
                            <Text style={styles.cardSubtitle}>{todo.category}</Text>
                        </View>

                        <Text style={[styles.cardBadge, {color: badgeColor}]}>
                            {todo.priority}
                        </Text>

                        <Text style={styles.cardIndex}>{index+1}</Text>
                    </View>
                )
           })}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        gap: 20,
    },
    card: {
        borderWidth: 1,
        borderColor: "#ebebebff",
        backgroundColor: "#f6f6f6ff",
        padding: 24,
        gap: 10,
        borderRadius: 10,
        position: "relative",
    },
    cardStack: {
        gap: 5,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: "600",
    },
    cardSubtitle: {
        color: "gray",
        fontSize: 11,
        fontWeight: "500",
        textTransform: "uppercase",
    },
    cardBadge: {
        paddingVertical: 5,
        paddingHorizontal: 12,
        alignSelf: "flex-start",
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.5,
        color: "white",
        borderRadius: 50,
        backgroundColor: "white",
    },
    cardIndex: {
        position: "absolute",
        right: 20,
        fontSize: 80,
        alignSelf: "center",
        opacity: 0.08
    },
})