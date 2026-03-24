import { ReactNode } from 'react';
import { StyleProp, StyleSheet, Text, TextStyle } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface AnimatedTextProps {
    children: ReactNode;
    delay?: number;
    style?: StyleProp<TextStyle>;
}

export default function AnimatedText({ children, delay = 0, style }: AnimatedTextProps) {
    return (
        <Animated.View
            entering={FadeInDown.duration(800).delay(delay)}
        >
            <Text style={[styles.text, style]}>{children}</Text>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    text: {
        color: '#2C1810',
    },
});
