import { Platform, Pressable, StyleSheet, Text } from 'react-native';

interface Props {
    label: string;
    onPress?: () => void;
    onLongPress: () => void;
}

export const PrimaryButton = ({ label, onPress, onLongPress }: Props) => {
    return (
        <Pressable
            onPress={() => onPress && onPress()}
            onLongPress={() => onLongPress && onLongPress()}
            style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed
            ]}
        >
            <Text style={styles.buttonText}>{label}</Text>
        </Pressable>
    )
}


const styles = StyleSheet.create({
    button: {
        backgroundColor: Platform.OS === 'android' ? '#50bfffff' : '#5372ffff',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
    },
    buttonPressed: {
        backgroundColor: Platform.OS === 'android' ? '#3593ffff' : '#3359ffff',
    },
    buttonText: {
        color: 'white'
    }
});