import AnimatedText from '@/components/AnimatedText';
import GrainBackground from '@/components/GrainBackground';
import OnboardingNav from '@/components/OnboardingNav';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function MethodScreen() {
    const router = useRouter();

    const EXAMPLES = [
        { icon: 'layers-outline', text: 'Define UI Flow', step: 'Stage 1' },
        { icon: 'database-outline', text: 'Setup Backend', step: 'Stage 2' },
        { icon: 'rocket-outline', text: 'Launch Beta', step: 'Stage 3' },
    ];

    return (
        <GrainBackground>
            <StatusBar style="dark" />
            <View style={styles.container}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <AnimatedText delay={200} style={styles.title}>
                        THE METHOD
                    </AnimatedText>

                    <AnimatedText delay={400} style={styles.body}>
                        Complete impossible goals by defining them clearly and breaking them down into stages.
                    </AnimatedText>

                    <View style={styles.steps}>
                        <Animated.View entering={FadeInDown.delay(600)} style={styles.stepCard}>
                            <View style={styles.stepNumberContainer}>
                                <Text style={styles.stepNumber}>1</Text>
                            </View>
                            <View style={styles.stepInfo}>
                                <Text style={styles.stepTitle}>DEFINE THE GOAL</Text>
                                <Text style={styles.stepDescription}>"Build an App in 3 months"</Text>
                            </View>
                        </Animated.View>

                        <MaterialCommunityIcons name="arrow-down" size={24} color="#FF2D78" style={styles.arrow} />

                        <Animated.View entering={FadeInDown.delay(800)} style={styles.stepCard}>
                            <View style={[styles.stepNumberContainer, { backgroundColor: '#FF2D78' }]}>
                                <Text style={[styles.stepNumber, { color: '#FFFFFF' }]}>2</Text>
                            </View>
                            <View style={styles.stepInfo}>
                                <Text style={styles.stepTitle}>BREAK INTO STAGES</Text>
                                <View style={styles.examples}>
                                    {EXAMPLES.map((example, i) => (
                                        <View key={i} style={styles.exampleItem}>
                                            <MaterialCommunityIcons name={example.icon as any} size={16} color="#FF2D78" />
                                            <Text style={styles.exampleText}><Text style={{ fontWeight: '700' }}>{example.step}:</Text> {example.text}</Text>
                                        </View>
                                    ))}
                                </View>
                            </View>
                        </Animated.View>
                    </View>
                </ScrollView>

                <OnboardingNav
                    currentStep={3}
                    totalSteps={9}
                    onBack={() => router.back()}
                    onNext={() => router.push('/onboarding/procrastination')}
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
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 40,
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
        fontSize: 16,
        color: '#5D4037',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 40,
    },
    steps: {
        gap: 12,
        alignItems: 'center',
    },
    stepCard: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 20,
        borderWidth: 1,
        borderColor: '#E6DCCF',
        width: '100%',
        gap: 16,
    },
    stepNumberContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#E6DCCF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepNumber: {
        fontWeight: '900',
        color: '#2C1810',
    },
    stepInfo: {
        flex: 1,
    },
    stepTitle: {
        fontSize: 14,
        fontWeight: '900',
        color: '#2C1810',
        letterSpacing: 1,
        marginBottom: 8,
    },
    stepDescription: {
        fontSize: 16,
        color: '#5D4037',
        fontStyle: 'italic',
    },
    arrow: {
        marginVertical: 4,
    },
    examples: {
        gap: 8,
    },
    exampleItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#FAF7F2',
        padding: 8,
        borderRadius: 6,
    },
    exampleText: {
        fontSize: 13,
        color: '#2C1810',
    },
});
