import { TouchableOpacity, StyleSheet } from 'react-native';
import { Plus, X } from 'lucide-react-native';

interface TodoButtonProps {
    isAdding: boolean;
    onPress: () => void;
}

export default function TodoButton({isAdding, onPress}:TodoButtonProps) {
    return (
        <TouchableOpacity style={styles.button} onPress={onPress}>
            {isAdding ? <X color="white" /> : <Plus color="white" />}
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        width: 60,
        height: 60,
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 50,
        position: "absolute",
        bottom: 24,
        right: 24,
    },
});