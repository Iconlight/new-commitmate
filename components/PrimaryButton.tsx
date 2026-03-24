import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

interface PrimaryButtonProps {
    onPress: () => void;
    children: string;
    disabled?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function PrimaryButton({ onPress, children, disabled = false }: PrimaryButtonProps) {
    const [isPressed, setIsPressed] = useState(false);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: withTiming(isPressed ? 0.98 : 1, { duration: 100 }) }],
        opacity: withTiming(disabled ? 0.5 : 1, { duration: 200 }),
    }));

    return (
        <AnimatedPressable
            onPress={onPress}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            disabled={disabled}
            style={[styles.button, animatedStyle]}
        >
            <LinearGradient
                colors={disabled ? ['#D7CCC8', '#BCAAA4'] : ['#FF2D78', '#D81B60']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
            >
                <Text style={styles.text}>{children}</Text>
            </LinearGradient>
        </AnimatedPressable>
    );
}

const styles = StyleSheet.create({
    button: {
        borderRadius: 4,
        overflow: 'hidden',
    },
    gradient: {
        paddingVertical: 18,
        paddingHorizontal: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 2,
        textTransform: 'uppercase',
    },
});
