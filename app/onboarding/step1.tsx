import AnimatedText from '@/components/AnimatedText';
import GrainBackground from '@/components/GrainBackground';
import OnboardingNav from '@/components/OnboardingNav';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function Step1Screen() {
    const router = useRouter();
    const [goal, setGoal] = useState('');

    return (
        <GrainBackground>
            <StatusBar style="dark" />
            <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
            >
                <View style={styles.content}>
                    <Animated.Text style={styles.number}>01</Animated.Text>
                    <AnimatedText delay={200} style={styles.title}>
                        DEFINE THE GOAL
                    </AnimatedText>

                    <AnimatedText delay={400} style={styles.body}>
                        Make it specific, measurable, and challenging.
                    </AnimatedText>

                    <Animated.View entering={FadeInDown.delay(600).duration(800)} style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. Run 10km under 50 minutes"
                            placeholderTextColor="#A1887F"
                            value={goal}
                            onChangeText={setGoal}
                            autoFocus
                        />
                    </Animated.View>

                    <View style={styles.tips}>
                        <View style={styles.tip}>
                            <View style={styles.tipDot} />
                            <AnimatedText style={styles.tipText}>Bad: "I want to get fit"</AnimatedText>
                        </View>
                        <View style={styles.tip}>
                            <View style={[styles.tipDot, { backgroundColor: '#FF2D78' }]} />
                            <AnimatedText style={[styles.tipText, { color: '#2C1810', fontWeight: '700' }]}>Good: "Lose 5kg in 2 months"</AnimatedText>
                        </View>
                    </View>
                </View>

                <OnboardingNav
                    currentStep={5}
                    totalSteps={9}
                    onBack={() => router.back()}
                    onNext={() => router.push('/onboarding/step2')}
                    nextDisabled={goal.trim().length < 5}
                />
            </KeyboardAvoidingView>
        </GrainBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 80,
    },
    number: {
        fontSize: 14,
        fontWeight: '900',
        color: '#FF2D78',
        letterSpacing: 2,
        marginBottom: 8,
        textAlign: 'center',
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
        lineHeight: 26,
        marginBottom: 48,
    },
    inputContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 20,
        borderWidth: 1,
        borderColor: '#E6DCCF',
        marginBottom: 32,
    },
    input: {
        fontSize: 20,
        color: '#2C1810',
        fontWeight: '600',
    },
    tips: {
        gap: 12,
    },
    tip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    tipDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#E6DCCF',
    },
    tipText: {
        fontSize: 14,
        color: '#8B4513',
    },
});
