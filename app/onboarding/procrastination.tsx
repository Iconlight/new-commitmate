import AnimatedText from '@/components/AnimatedText';
import GrainBackground from '@/components/GrainBackground';
import OnboardingNav from '@/components/OnboardingNav';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function ProcrastinationScreen() {
    const router = useRouter();
    const [task, setTask] = useState('');

    return (
        <GrainBackground>
            <StatusBar style="dark" />
            <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
            >
                <View style={styles.content}>
                    <AnimatedText delay={200} style={styles.title}>
                        THE QUESTION
                    </AnimatedText>

                    <AnimatedText delay={400} style={styles.body}>
                        What is one thing you've been procrastinating on?
                    </AnimatedText>

                    <Animated.View entering={FadeInDown.delay(600).duration(800)} style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. Writing my book, Starting to gym..."
                            placeholderTextColor="#A1887F"
                            value={task}
                            onChangeText={setTask}
                            multiline
                        />
                    </Animated.View>
                </View>

                <OnboardingNav
                    currentStep={4}
                    totalSteps={8}
                    onBack={() => router.back()}
                    onNext={() => router.push('/onboarding/step1')}
                    nextDisabled={task.trim().length < 3}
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
    title: {
        fontSize: 34,
        fontWeight: '900',
        color: '#2C1810',
        textAlign: 'center',
        letterSpacing: 2,
        marginBottom: 16,
    },
    body: {
        fontSize: 20,
        color: '#5D4037',
        textAlign: 'center',
        lineHeight: 30,
        marginBottom: 48,
        fontWeight: '600',
    },
    inputContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 20,
        borderWidth: 2,
        borderColor: '#FF2D78',
        minHeight: 120,
        shadowColor: '#FF2D78',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    input: {
        fontSize: 18,
        color: '#2C1810',
        textAlignVertical: 'top',
        height: '100%',
    },
});
