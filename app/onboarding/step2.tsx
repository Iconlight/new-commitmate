import AnimatedText from '@/components/AnimatedText';
import GrainBackground from '@/components/GrainBackground';
import OnboardingNav from '@/components/OnboardingNav';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function Step2Screen() {
    const router = useRouter();
    const [deadline, setDeadline] = useState<string | null>(null);

    const OPTIONS = [
        { label: '30 DAYS', sub: 'Short sprint', value: '30' },
        { label: '90 DAYS', sub: 'Standard cycle', value: '90' },
        { label: '6 MONTHS', sub: 'Long term habit', value: '180' },
        { label: 'CUSTOM', sub: 'The chosen path', value: 'custom' },
    ];

    return (
        <GrainBackground>
            <StatusBar style="dark" />
            <View style={styles.container}>
                <View style={styles.content}>
                    <Text style={styles.number}>02</Text>
                    <AnimatedText delay={200} style={styles.title}>
                        SET THE DEADLINE
                    </AnimatedText>

                    <AnimatedText delay={400} style={styles.body}>
                        A goal without a deadline is just a dream. Choose your timeline.
                    </AnimatedText>

                    <View style={styles.options}>
                        {OPTIONS.map((option, i) => (
                            <Animated.View key={option.value} entering={FadeInDown.delay(600 + i * 100)}>
                                <Pressable 
                                    onPress={() => setDeadline(option.value)}
                                    style={[
                                        styles.option,
                                        deadline === option.value && styles.selectedOption
                                    ]}
                                >
                                    <View>
                                        <Text style={[
                                            styles.optionLabel,
                                            deadline === option.value && styles.selectedText
                                        ]}>{option.label}</Text>
                                        <Text style={styles.optionSub}>{option.sub}</Text>
                                    </View>
                                    {deadline === option.value && (
                                        <MaterialCommunityIcons name="check-circle" size={24} color="#FF2D78" />
                                    )}
                                </Pressable>
                            </Animated.View>
                        ))}
                    </View>
                </View>

                <OnboardingNav
                    currentStep={6}
                    totalSteps={9}
                    onBack={() => router.back()}
                    onNext={() => router.push('/onboarding/step3')}
                    nextDisabled={!deadline}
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
    options: {
        gap: 16,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        padding: 24,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E6DCCF',
    },
    selectedOption: {
        borderColor: '#FF2D78',
        backgroundColor: '#FFF0F5',
    },
    optionLabel: {
        fontSize: 18,
        fontWeight: '900',
        color: '#2C1810',
        letterSpacing: 1,
    },
    selectedText: {
        color: '#FF2D78',
    },
    optionSub: {
        fontSize: 12,
        color: '#8B4513',
        marginTop: 4,
    },
});
