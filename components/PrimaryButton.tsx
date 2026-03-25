import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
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
        transform: [{ scale: withTiming(isPressed ? 0.96 : 1, { duration: 100 }) }],
        opacity: withTiming(disabled ? 0.5 : 1, { duration: 200 }),
    }));

    return (
        <View style={styles.shadowContainer}>
            <AnimatedPressable
                onPress={onPress}
                onPressIn={() => setIsPressed(true)}
                onPressOut={() => setIsPressed(false)}
                disabled={disabled}
                style={[styles.button, animatedStyle]}
            >
                <BlurView intensity={80} tint="light" style={StyleSheet.absoluteFill} />
                <LinearGradient
                    colors={disabled ? ['#D7CCC888', '#BCAAA488'] : ['#FF2D78CC', '#D81B60AA']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradient}
                >
                    <Text style={styles.text}>{children}</Text>
                </LinearGradient>
            </AnimatedPressable>
        </View>
    );
}

const styles = StyleSheet.create({
    shadowContainer: {
        shadowColor: '#FF2D78',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 8,
    },
    button: {
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.4)',
    },
    gradient: {
        paddingVertical: 16,
        paddingHorizontal: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '900',
        letterSpacing: 2,
        textTransform: 'uppercase',
    },
});
