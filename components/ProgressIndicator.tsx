import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

interface ProgressIndicatorProps {
    currentStep: number;
    totalSteps: number;
}

export default function ProgressIndicator({ currentStep, totalSteps }: ProgressIndicatorProps) {
    return (
        <View style={styles.container}>
            {Array.from({ length: totalSteps }).map((_, index) => (
                <Animated.View
                    key={index}
                    entering={FadeIn.duration(300).delay(index * 50)}
                    style={[
                        styles.dot,
                        {
                            backgroundColor: index < currentStep ? '#22c55e' : '#1a1a1a',
                            transform: [{ scale: index === currentStep - 1 ? 1.2 : 1 }],
                        },
                    ]}
                />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
});
