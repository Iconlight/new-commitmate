import { BlurView } from 'expo-blur';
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
                    <View style={styles.glassContainer}>
                        <BlurView intensity={60} tint="light" style={StyleSheet.absoluteFill} />
                        <Pressable onPress={onBack} style={styles.navButton}>
                            <MaterialCommunityIcons name="chevron-left" size={28} color="#2C1810" />
                        </Pressable>
                    </View>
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
                                backgroundColor: index < currentStep ? '#FF2D78' : '#E6DCCF',
                                width: index === currentStep - 1 ? 20 : 6,
                                opacity: index < currentStep ? 1 : 0.6,
                            },
                        ]}
                    />
                ))}
            </View>

            {/* Next Button */}
            <View style={styles.buttonWrapper}>
                <View style={[styles.glassContainer, nextDisabled && styles.disabled]}>
                    <BlurView intensity={60} tint="light" style={StyleSheet.absoluteFill} />
                    <Pressable
                        onPress={onNext}
                        disabled={nextDisabled}
                        style={styles.navButton}
                    >
                        <MaterialCommunityIcons
                            name="chevron-right"
                            size={28}
                            color={nextDisabled ? '#8B4513' : '#FF2D78'}
                        />
                    </Pressable>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 24,
        paddingHorizontal: 24,
        backgroundColor: 'transparent',
    },
    buttonWrapper: {
        width: 44,
        height: 44,
    },
    glassContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    navButton: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    dotsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dot: {
        height: 6,
        borderRadius: 3,
    },
    disabled: {
        opacity: 0.4,
    },
});
