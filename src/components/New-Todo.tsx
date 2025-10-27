import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
    onSubmit: (todo: {
        name: string; 
        category: string; 
        priority: "LOW" | "MEDIUM" | "HIGH" 
    }) => void;
}
const PRIORITIES = ["LOW", "MEDIUM", "HIGH"] as const;

export default function NewTodo({onSubmit}:Props) {
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [loading, setLoading] = useState(false);
    const [priority, setPriority] = useState<"LOW" | "MEDIUM" | "HIGH">("LOW");

    function handleSubmit() {
        if (!name.trim() || !category.trim()) 
            return; // basic validation

        setLoading(true);
        setTimeout(() => {
            onSubmit({ name, category, priority });
            resetForm();
            setLoading(false);
        }, 3000);
    }

    function resetForm(){
        setName("");
        setCategory("");
        setPriority("LOW");
    }

    return (
        <View style={styles.container}>
            <View style={styles.form}>
                <View style={styles.formItem}>
                    <Text style={styles.formItemLabel}>
                        Todo
                    </Text>
                    <TextInput 
                        style={styles.formTextInput} 
                        placeholder='What needs to be done?'
                        placeholderTextColor="#c3c3c3ff"
                        value={name}
                        onChangeText={setName}
                    />
                </View>

                <View style={styles.formItem}>
                    <Text style={styles.formItemLabel}>
                        Category
                    </Text>
                    <TextInput 
                        style={styles.formTextInput} 
                        placeholder='Add a category'
                        placeholderTextColor="#c3c3c3ff"
                        value={category}
                        onChangeText={setCategory}
                    />
                </View>

                <View style={styles.formItem}>
                    <Text style={styles.formItemLabel}>
                        Todo Priority
                    </Text>
                    <View style={styles.tabs}>
                        {PRIORITIES.map(tab => (
                            <TouchableOpacity 
                                key={tab} 
                                onPress={() => setPriority(tab)} 
                                style={[styles.tab, priority === tab && styles.tabActive]}
                            >
                                <Text style={[styles.tabLabel, priority === tab && styles.tabLabelActive]}>
                                    {tab}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </View>

            <TouchableOpacity style={styles.formButton} onPress={handleSubmit}>
                <Text style={styles.formButtonLabel}>
                    {loading ? "Loading ..." : "Done"}
                </Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: 60,
    },
    form: {
        gap: 25,
    },
    formItem: {
        gap: 8,
    },
    formItemLabel: {
        fontSize: 13,
    },
    formTextInput: {
        borderWidth: 1,
        borderColor: "#bbbbbbff",
        borderRadius: 4,
        paddingHorizontal: 15,
        paddingVertical: 13,
    },
    formButton: {
        padding: 15,
        borderRadius: 4,
        backgroundColor: "black",
        alignItems: "center"
    },
    formButtonLabel: {
        color: "white",
        fontSize: 12,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    tabs: {
        flexDirection: "row",
        alignItems: "center",
        gap: 20,
    },
    tab: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#bbbbbbff",
        padding: 10,
        justifyContent: "center",
        alignItems: "center",
    },
    tabActive: {
        backgroundColor: "black",
        borderColor: "black",
    },
    tabLabel: {
        fontSize: 12,
        letterSpacing: 0.5,
    },
    tabLabelActive: {
        color: "white",
    },
});