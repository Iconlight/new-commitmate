import AnimatedText from '@/components/AnimatedText';
import GrainBackground from '@/components/GrainBackground';
import OnboardingNav from '@/components/OnboardingNav';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

export default function IsolationScreen() {
    const router = useRouter();

    return (
        <GrainBackground>
            <StatusBar style="dark" />
            <View style={styles.container}>
                <View style={styles.content}>
                    <Animated.View
                        entering={FadeIn.duration(1000)}
                        style={styles.iconContainer}
                    >
                        <MaterialCommunityIcons name="account-off" size={100} color="#2C1810" />
                    </Animated.View>

                    <AnimatedText delay={400} style={styles.title}>
                        ISOLATION KILLS
                    </AnimatedText>

                    <AnimatedText delay={600} style={styles.body}>
                        Isolation kills motivation and eventually kills goal completion.{"\n\n"}
                        When you work alone, you only answer to your own excuses.
                    </AnimatedText>

                    <Animated.View
                        entering={FadeInDown.delay(1000).duration(800)}
                        style={styles.warningCard}
                    >
                        <MaterialCommunityIcons name="alert-circle" size={24} color="#FF2D78" />
                        <AnimatedText style={styles.warningText}>
                            90% of solo goals are abandoned within 30 days.
                        </AnimatedText>
                    </Animated.View>
                </View>

                <OnboardingNav
                    currentStep={2}
                    totalSteps={9}
                    onBack={() => router.back()}
                    onNext={() => router.push('/onboarding/method')}
                />
            </View>
        </GrainBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 60,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        bottom: 40,
    },
    iconContainer: {
        marginBottom: 32,
    },
    title: {
        fontSize: 34,
        fontWeight: '900',
        color: '#2C1810',
        textAlign: 'center',
        letterSpacing: 2,
        marginBottom: 16,
    },
    body: {
        fontSize: 18,
        color: '#5D4037',
        textAlign: 'center',
        lineHeight: 28,
        marginBottom: 48,
    },
    warningCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#FFC0CB',
        gap: 12,
    },
    warningText: {
        fontSize: 14,
        color: '#2C1810',
        flex: 1,
        fontWeight: '600',
    },
});
