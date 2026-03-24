import AnimatedText from '@/components/AnimatedText';
import GrainBackground from '@/components/GrainBackground';
import OnboardingNav from '@/components/OnboardingNav';
import PrimaryButton from '@/components/PrimaryButton';
import { supabase } from '@/lib/supabase';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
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
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSignup = async () => {
        if (!email || !password || !fullName) {
            Alert.alert('Error', 'Please fill in all fields');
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
            Alert.alert('Error', error.message || 'Signup failed');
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
                        <Text style={styles.stepIndicator}>STEP 04</Text>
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
                            <Text style={styles.label}>FULL NAME</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="e.g. Zuriel"
                                placeholderTextColor="#A1887F"
                                value={fullName}
                                onChangeText={setFullName}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>EMAIL ADDRESS</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="name@example.com"
                                placeholderTextColor="#A1887F"
                                value={email}
                                onChangeText={setEmail}
                                autoCapitalize="none"
                                keyboardType="email-address"
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>PASSWORD</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="••••••••"
                                placeholderTextColor="#A1887F"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                            />
                        </View>

                        <View style={styles.buttonContainer}>
                            {loading ? (
                                <ActivityIndicator color="#FF2D78" size="large" />
                            ) : (
                                <PrimaryButton 
                                    onPress={handleSignup}
                                    disabled={!fullName || !email || !password}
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
                    currentStep={8}
                    totalSteps={8}
                    onBack={() => router.back()}
                    onNext={handleSignup}
                    nextDisabled={loading || !fullName || !email || !password}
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
