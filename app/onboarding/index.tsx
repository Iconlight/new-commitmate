import GrainBackground from '@/components/GrainBackground';
import PrimaryButton from '@/components/PrimaryButton';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

export default function OnboardingIndex() {
    const router = useRouter();

    return (
        <GrainBackground>
            <StatusBar style="light" />
            <View style={styles.container}>
                <View style={styles.content}>
                    <Animated.View
                        entering={FadeIn.duration(1000)}
                        style={styles.logoContainer}
                    >
                        <View style={styles.logo}>
                            <View style={styles.logoInner} />
                        </View>
                    </Animated.View>

                    <Animated.Text
                        entering={FadeInDown.delay(400).duration(800)}
                        style={styles.appName}
                    >
                        COMMITMATE
                    </Animated.Text>

                    <Animated.Text
                        entering={FadeInDown.delay(800).duration(800)}
                        style={styles.slogan}
                    >
                        WHERE EXCUSES{"\n"}GO TO DIE
                    </Animated.Text>
                </View>

                <Animated.View
                    entering={FadeIn.delay(1200).duration(1000)}
                    style={styles.buttonContainer}
                >
                    <PrimaryButton onPress={() => router.push('/onboarding/science')}>
                        GET STARTED
                    </PrimaryButton>
                </Animated.View>
            </View>
        </GrainBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 24,
        paddingVertical: 60,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoContainer: {
        marginBottom: 40,
    },
    logo: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: '#FF2D78',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#FF2D78',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    logoInner: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#FF2D78',
    },
    appName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#8B4513',
        letterSpacing: 8,
        marginBottom: 24,
        textAlign: 'center',
    },
    slogan: {
        fontSize: 48,
        fontWeight: '900',
        color: '#2C1810',
        textAlign: 'center',
        letterSpacing: 2,
        lineHeight: 56,
    },
    buttonContainer: {
        marginTop: 'auto',
    },
});
