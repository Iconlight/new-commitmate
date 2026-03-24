import AnimatedText from '@/components/AnimatedText';
import GrainBackground from '@/components/GrainBackground';
import { supabase } from '@/lib/supabase';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

export default function AuthScreen() {
    const router = useRouter();
    const { username } = useLocalSearchParams<{ username?: string }>();

    const [isSignUp, setIsSignUp] = useState(!!username);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleAuth = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setIsLoading(true);

        try {
            if (isSignUp) {
                // Sign Up
                const { data: authData, error: authError } = await supabase.auth.signUp({
                    email,
                    password,
                });

                if (authError) throw authError;

                if (authData.user && username) {
                    // Create profile linking the UID to the chosen handle
                    const { error: profileError } = await supabase
                        .from('profiles')
                        .insert([
                            {
                                id: authData.user.id,
                                username: username.toLowerCase(),
                            },
                        ]);

                    if (profileError) {
                        console.error('Profile creation error:', profileError);
                        Alert.alert('Partially Successful', 'Account created, but handle linking failed. Please contact support.');
                    }
                }

                Alert.alert('Success', 'Welcome to the Squad. Check your email for verification.');
                router.replace('/(tabs)');
            } else {
                // Sign In
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });

                if (error) throw error;
                router.replace('/(tabs)');
            }
        } catch (error: any) {
            Alert.alert('Authentication Error', error.message || 'Something went wrong');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <GrainBackground>
            <StatusBar style="dark" />
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <View style={styles.content}>
                    {/* Header */}
                    <Animated.View
                        entering={FadeIn.duration(1000).delay(200)}
                        style={styles.header}
                    >
                        <MaterialCommunityIcons
                            name={isSignUp ? "account-plus" : "login"}
                            size={60}
                            color="#FF2D78"
                        />
                    </Animated.View>

                    <AnimatedText delay={400} style={styles.title}>
                        {isSignUp ? 'JOIN THE SQUAD' : 'WELCOME BACK'}
                    </AnimatedText>

                    {username && isSignUp && (
                        <Animated.View entering={FadeInDown.delay(600)} style={styles.handleBadge}>
                            <Text style={styles.handleText}>Claiming handle: @{username}</Text>
                        </Animated.View>
                    )}

                    {/* Form */}
                    <Animated.View
                        entering={FadeInDown.duration(800).delay(800)}
                        style={styles.form}
                    >
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>EMAIL ADDRESS</Text>
                            <TextInput
                                style={styles.input}
                                value={email}
                                onChangeText={setEmail}
                                placeholder="name@example.com"
                                placeholderTextColor="#A1887F"
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>PASSWORD</Text>
                            <TextInput
                                style={styles.input}
                                value={password}
                                onChangeText={setPassword}
                                placeholder="••••••••"
                                placeholderTextColor="#A1887F"
                                secureTextEntry
                            />
                        </View>

                        <Pressable
                            onPress={handleAuth}
                            disabled={isLoading}
                            style={[styles.button, isLoading && styles.buttonDisabled]}
                        >
                            {isLoading ? (
                                <ActivityIndicator color="#FFFFFF" />
                            ) : (
                                <Text style={styles.buttonText}>
                                    {isSignUp ? 'CREATE ACCOUNT' : 'SIGN IN'}
                                </Text>
                            )}
                        </Pressable>

                        <Pressable
                            onPress={() => setIsSignUp(!isSignUp)}
                            style={styles.toggle}
                        >
                            <Text style={styles.toggleText}>
                                {isSignUp
                                    ? "Already a member? Sign In"
                                    : "Don't have an account? Sign Up"}
                            </Text>
                        </Pressable>
                    </Animated.View>
                </View>

                {/* Footer Link */}
                <Animated.View
                    entering={FadeIn.delay(1200)}
                    style={styles.footer}
                >
                    <Pressable onPress={() => router.back()}>
                        <Text style={styles.backLink}>← Back to onboarding</Text>
                    </Pressable>
                </Animated.View>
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
    },
    header: {
        alignSelf: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: '900',
        color: '#2C1810',
        textAlign: 'center',
        letterSpacing: 2,
        marginBottom: 16,
    },
    handleBadge: {
        backgroundColor: '#FFF0F5',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        alignSelf: 'center',
        borderWidth: 1,
        borderColor: '#FF2D7844',
        marginBottom: 32,
    },
    handleText: {
        color: '#FF2D78',
        fontSize: 14,
        fontWeight: '700',
    },
    form: {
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
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E6DCCF',
        borderRadius: 8,
        padding: 16,
        color: '#2C1810',
        fontSize: 16,
        fontWeight: '600',
    },
    button: {
        backgroundColor: '#FF2D78',
        padding: 18,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonDisabled: {
        backgroundColor: '#D7CCC8',
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: '900',
        fontSize: 14,
        letterSpacing: 1,
    },
    toggle: {
        alignItems: 'center',
        marginTop: 12,
    },
    toggleText: {
        color: '#5D4037',
        fontSize: 12,
    },
    footer: {
        paddingBottom: 40,
        alignItems: 'center',
    },
    backLink: {
        color: '#8B4513',
        fontSize: 12,
        fontWeight: '600',
    },
});
