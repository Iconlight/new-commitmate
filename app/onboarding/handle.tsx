import AnimatedText from '@/components/AnimatedText';
import GrainBackground from '@/components/GrainBackground';
import OnboardingNav from '@/components/OnboardingNav';
import { supabase } from '@/lib/supabase';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

export default function HandleScreen() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [isChecking, setIsChecking] = useState(false);
    const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
    const [errorMessage, setErrorMessage] = useState('');

    const validateUsername = (text: string): boolean => {
        const regex = /^[a-z0-9_]{3,20}$/;
        return regex.test(text);
    };

    useEffect(() => {
        if (username.length < 3) {
            setIsAvailable(null);
            setErrorMessage('');
            return;
        }

        if (!validateUsername(username)) {
            setIsAvailable(false);
            setErrorMessage('Only lowercase letters, numbers, and underscores (3-20 chars)');
            return;
        }

        setIsChecking(true);
        setErrorMessage('');

        const timer = setTimeout(async () => {
            try {
                const { data, error } = await supabase
                    .from('profiles')
                    .select('username')
                    .eq('username', username)
                    .maybeSingle();

                if (error) {
                    setErrorMessage('Error checking availability');
                } else if (!data) {
                    setIsAvailable(true);
                } else {
                    setIsAvailable(false);
                    setErrorMessage('This handle is already claimed');
                }
            } catch (error) {
                setErrorMessage('Error connecting to database');
            } finally {
                setIsChecking(false);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [username]);

    return (
        <GrainBackground>
            <StatusBar style="dark" />
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <View style={styles.content}>
                    <Text style={styles.stepTitle}>STEP 08</Text>
                    <AnimatedText delay={200} style={styles.title}>
                        THE FINAL STEP
                    </AnimatedText>

                    <AnimatedText delay={400} style={styles.subtitle}>
                        Claim your handle. This is how your tribe will identify you in the Hall of Fame.
                    </AnimatedText>

                    <Animated.View
                        entering={FadeInDown.duration(800).delay(600)}
                        style={styles.inputSection}
                    >
                        <View style={[
                            styles.inputWrapper,
                            isAvailable === true ? styles.inputSuccess : (isAvailable === false || !!errorMessage) ? styles.inputError : null,
                        ]}>
                            <Text style={styles.inputPrefix}>@</Text>
                            <TextInput
                                style={styles.input}
                                value={username}
                                onChangeText={(text) => setUsername(text.toLowerCase())}
                                placeholder="yourhandle"
                                placeholderTextColor="#A1887F"
                                autoCapitalize="none"
                                autoCorrect={false}
                                autoFocus={true}
                                maxLength={20}
                            />
                            {isChecking && <ActivityIndicator size="small" color="#FF2D78" />}
                            {isAvailable === true && !isChecking && (
                                <MaterialCommunityIcons name="check-circle" size={24} color="#22C55E" />
                            )}
                            {isAvailable === false && !isChecking && (
                                <MaterialCommunityIcons name="close-circle" size={24} color="#EF4444" />
                            )}
                        </View>

                        {!!errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}
                        {isAvailable === true && (
                            <Text style={styles.successText}>This handle is available!</Text>
                        )}
                    </Animated.View>

                    <Animated.View
                        entering={FadeIn.duration(800).delay(800)}
                        style={styles.tip}
                    >
                        <MaterialCommunityIcons name="lightbulb-on-outline" size={20} color="#FF2D78" />
                        <Text style={styles.tipText}>Tip: Choose something professional and memorable.</Text>
                    </Animated.View>
                </View>

                <OnboardingNav
                    currentStep={8}
                    totalSteps={9}
                    onBack={() => router.back()}
                    onNext={() => router.push({
                        pathname: '/onboarding/signup',
                        params: { username }
                    })}
                    nextDisabled={!isAvailable || isChecking}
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
        paddingTop: 100,
        alignItems: 'center',
    },
    stepTitle: {
        fontSize: 14,
        fontWeight: '900',
        color: '#FF2D78',
        letterSpacing: 2,
        marginBottom: 16,
    },
    title: {
        fontSize: 34,
        fontWeight: '900',
        color: '#2C1810',
        textAlign: 'center',
        letterSpacing: 2,
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 16,
        color: '#5D4037',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 48,
    },
    inputSection: {
        width: '100%',
        marginBottom: 32,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E6DCCF',
        borderRadius: 16,
        paddingHorizontal: 20,
        paddingVertical: 18,
        gap: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    inputSuccess: {
        borderColor: '#22C55E',
    },
    inputError: {
        borderColor: '#EF4444',
    },
    inputPrefix: {
        fontSize: 24,
        fontWeight: '700',
        color: '#8B4513',
    },
    input: {
        flex: 1,
        fontSize: 24,
        fontWeight: '600',
        color: '#2C1810',
    },
    errorText: {
        fontSize: 13,
        color: '#EF4444',
        marginTop: 8,
        textAlign: 'center',
    },
    successText: {
        fontSize: 13,
        color: '#22C55E',
        marginTop: 8,
        textAlign: 'center',
    },
    tip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        opacity: 0.8,
    },
    tipText: {
        fontSize: 14,
        color: '#8B4513',
        fontStyle: 'italic',
    },
});
