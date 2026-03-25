import AnimatedText from '@/components/AnimatedText';
import GrainBackground from '@/components/GrainBackground';
import OnboardingNav from '@/components/OnboardingNav';
import PrimaryButton from '@/components/PrimaryButton';
import { supabase } from '@/lib/supabase';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState, useMemo } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

export default function SignupScreen() {
    const router = useRouter();
    const { username } = useLocalSearchParams<{ username: string }>();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    const isEmailValid = useMemo(() => email.length > 0 && emailRegex.test(email), [email]);
    const isNameValid = useMemo(() => {
        const parts = fullName.trim().split(/\s+/);
        return parts.length >= 2 && parts.every(p => p.length >= 2);
    }, [fullName]);
    const isPasswordValid = useMemo(() => password.length >= 8, [password]);

    const handleSignup = async () => {
        if (!isNameValid) {
            Alert.alert('Invalid Name', 'Please enter at least two names (e.g. Zuriel Smith)');
            return;
        }
        if (!isEmailValid) {
            Alert.alert('Invalid Email', 'Please enter a valid email address');
            return;
        }

        setLoading(true);
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: fullName,
                    }
                }
            });

            if (error) throw error;

            if (data.user) {
                // Create profile
                const { error: profileError } = await supabase
                    .from('profiles')
                    .insert([
                        {
                            id: data.user.id,
                            full_name: fullName,
                        },
                    ]);
                
                if (profileError) console.error('Profile error:', profileError);
            }

            Alert.alert('Success', 'Welcome to CommitMate! Your commitment is locked in.');
            router.replace('/(tabs)');
        } catch (error: any) {
            Alert.alert('Signup Error', error.message || 'Signup failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <GrainBackground>
            <StatusBar style="dark" />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Header */}
                    <Animated.View
                        entering={FadeIn.duration(800)}
                        style={styles.header}
                    >
                        <Text style={styles.stepIndicator}>STEP 09</Text>
                        <Text style={styles.title}>LOCK IT IN</Text>
                        <Text style={styles.subtitle}>
                            Create your account to start building your squad and locking in your success.
                        </Text>
                    </Animated.View>

                    {/* Form */}
                    <Animated.View
                        entering={FadeInDown.duration(800).delay(400)}
                        style={styles.form}
                    >
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>FULL NAME (MIN 2 NAMES)</Text>
                            <TextInput
                                style={[styles.input, fullName.length > 0 && !isNameValid && styles.inputError]}
                                placeholder="e.g. Zuriel Smith"
                                placeholderTextColor="#A1887F"
                                value={fullName}
                                onChangeText={setFullName}
                                autoCorrect={false}
                            />
                            {fullName.length > 0 && !isNameValid && (
                                <Text style={styles.errorText}>Please enter at least two names</Text>
                            )}
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>EMAIL ADDRESS</Text>
                            <TextInput
                                style={[styles.input, email.length > 0 && !isEmailValid && styles.inputError]}
                                placeholder="name@example.com"
                                placeholderTextColor="#A1887F"
                                value={email}
                                onChangeText={setEmail}
                                autoCapitalize="none"
                                keyboardType="email-address"
                                autoCorrect={false}
                            />
                            {email.length > 0 && !isEmailValid && (
                                <Text style={styles.errorText}>Please enter a valid email address</Text>
                            )}
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>PASSWORD (MIN 8 CHARS)</Text>
                            <TextInput
                                style={[styles.input, password.length > 0 && !isPasswordValid && styles.inputError]}
                                placeholder="••••••••"
                                placeholderTextColor="#A1887F"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                            />
                            {password.length > 0 && !isPasswordValid && (
                                <Text style={styles.errorText}>Password must be at least 8 characters</Text>
                            )}
                        </View>

                        <View style={styles.buttonContainer}>
                            {loading ? (
                                <ActivityIndicator color="#FF2D78" size="large" />
                            ) : (
                                <PrimaryButton 
                                    onPress={handleSignup}
                                    disabled={!isNameValid || !isEmailValid || !isPasswordValid}
                                >
                                    FINISH ONBOARDING
                                </PrimaryButton>
                            )}
                        </View>
                    </Animated.View>

                    {/* Promise */}
                    <Animated.View
                        entering={FadeIn.duration(800).delay(800)}
                        style={styles.promise}
                    >
                        <MaterialCommunityIcons name="shield-lock" size={20} color="#FF2D78" />
                        <Text style={styles.promiseText}>
                            We use behavioral psychology to ensure you never quit.
                        </Text>
                    </Animated.View>
                </ScrollView>

                <OnboardingNav
                    currentStep={9}
                    totalSteps={9}
                    onBack={() => router.back()}
                    onNext={handleSignup}
                    nextDisabled={loading || !isNameValid || !isEmailValid || !isPasswordValid}
                />
            </KeyboardAvoidingView>
        </GrainBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingTop: 60,
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    stepIndicator: {
        fontSize: 14,
        fontWeight: '900',
        color: '#FF2D78',
        letterSpacing: 4,
        marginBottom: 16,
    },
    title: {
        fontSize: 40,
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
    },
    form: {
        backgroundColor: '#FFFFFF',
        padding: 24,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E6DCCF',
        gap: 20,
    },
    inputGroup: {
        gap: 8,
    },
    label: {
        fontSize: 10,
        fontWeight: '700',
        color: '#8B4513',
        letterSpacing: 2,
    },
    input: {
        borderBottomWidth: 1,
        borderBottomColor: '#E6DCCF',
        paddingVertical: 10,
        color: '#2C1810',
        fontSize: 16,
        fontWeight: '700',
    },
    inputError: {
        borderBottomColor: '#EF4444',
    },
    errorText: {
        fontSize: 12,
        color: '#EF4444',
        fontWeight: '500',
    },
    buttonContainer: {
        marginTop: 10,
    },
    promise: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 32,
        gap: 12,
        opacity: 0.8,
    },
    promiseText: {
        fontSize: 12,
        color: '#8B4513',
        fontStyle: 'italic',
    },
});
