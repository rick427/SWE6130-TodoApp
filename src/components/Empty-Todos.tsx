import { View, Image, Text, StyleSheet } from 'react-native';

import emptyImg from "../assets/empty.png";

export default function EmptyTodos() {
    return (
        <View style={styles.box}>
            <Image source={emptyImg} style={styles.boxImage} />

            <View style={styles.boxStack}>
                <Text style={styles.boxTitle}>
                    No Tasks Found
                </Text>
                <Text style={styles.boxSubtitle}>
                    You have no todos yet. Create one via the 
                    button to begin tracking.
                </Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    box: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 24,
        marginBottom: 50, // Offset
    },
    boxImage: {
        width: 240,
        height: 240,
        resizeMode: "contain"
    },
    boxStack: {
        gap: 10,
        alignItems: "center"
    },
    boxTitle: {
        fontSize: 18,
        fontWeight: "600",
    },
    boxSubtitle: {
        fontSize: 14,
        fontWeight: "300",
        width: 280,
        textAlign: "center",
        lineHeight: 20,
    },
});