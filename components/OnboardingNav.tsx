import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

interface OnboardingNavProps {
    currentStep: number;
    totalSteps: number;
    onBack?: () => void;
    onNext: () => void;
    nextDisabled?: boolean;
}

export default function OnboardingNav({
    currentStep,
    totalSteps,
    onBack,
    onNext,
    nextDisabled = false,
}: OnboardingNavProps) {
    return (
        <View style={styles.container}>
            {/* Back Button */}
            <View style={styles.buttonWrapper}>
                {onBack && (
                    <Pressable onPress={onBack} style={styles.navButton}>
                        <MaterialCommunityIcons name="chevron-left" size={32} color="#2C1810" />
                    </Pressable>
                )}
            </View>

            {/* Dots */}
            <View style={styles.dotsContainer}>
                {Array.from({ length: totalSteps }).map((_, index) => (
                    <Animated.View
                        key={index}
                        entering={FadeIn.delay(index * 50)}
                        style={[
                            styles.dot,
                            {
                                backgroundColor: index < currentStep ? '#FF2D78' : '#D7CCC8',
                                width: index === currentStep - 1 ? 24 : 8,
                                opacity: index < currentStep ? 1 : 0.5,
                            },
                        ]}
                    />
                ))}
            </View>

            {/* Next Button */}
            <View style={styles.buttonWrapper}>
                <Pressable
                    onPress={onNext}
                    disabled={nextDisabled}
                    style={[styles.navButton, nextDisabled && styles.disabled]}
                >
                    <MaterialCommunityIcons
                        name="chevron-right"
                        size={32}
                        color={nextDisabled ? '#D7CCC8' : '#FF2D78'}
                    />
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 20,
        paddingHorizontal: 16,
        backgroundColor: 'transparent',
    },
    buttonWrapper: {
        width: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
    navButton: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    dotsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    dot: {
        height: 4,
        borderRadius: 2,
    },
    disabled: {
        opacity: 0.5,
    },
});
