import AnimatedText from '@/components/AnimatedText';
import GrainBackground from '@/components/GrainBackground';
import OnboardingNav from '@/components/OnboardingNav';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function Step3Screen() {
    const router = useRouter();

    const BENEFITS = [
        { icon: 'account-child-circle', title: 'Absolute Trust', text: 'Friends won\'t let you quit.' },
        { icon: 'target', title: 'Direct Accountability', text: 'Real-time updates on progress.' },
        { icon: 'trophy-outline', title: 'Shared Results', text: 'Win or lose together as a unit.' },
    ];

    return (
        <GrainBackground>
            <StatusBar style="dark" />
            <View style={styles.container}>
                <View style={styles.content}>
                    <Text style={styles.number}>03</Text>
                    <AnimatedText delay={200} style={styles.title}>
                        BUILD YOUR SQUAD
                    </AnimatedText>

                    <AnimatedText delay={400} style={styles.body}>
                        You are the average of the 5 people you spend the most time with.
                    </AnimatedText>

                    <Animated.View entering={FadeInDown.delay(600)} style={styles.instructionCard}>
                        <MaterialCommunityIcons name="account-group" size={40} color="#FF2D78" />
                        <Text style={styles.instructionTitle}>INVITE FRIENDS</Text>
                        <Text style={styles.instructionText}>
                            Once you create your account, you'll form a "Tribe" with 5-7 of your closest friends to lock in your success.
                        </Text>
                    </Animated.View>

                    <View style={styles.benefits}>
                        {BENEFITS.map((b, i) => (
                            <Animated.View key={i} entering={FadeInDown.delay(800 + i * 100)} style={styles.benefitItem}>
                                <View style={styles.benefitIcon}>
                                    <MaterialCommunityIcons name={b.icon as any} size={24} color="#FF2D78" />
                                </View>
                                <View>
                                    <Text style={styles.benefitTitle}>{b.title}</Text>
                                    <Text style={styles.benefitText}>{b.text}</Text>
                                </View>
                            </Animated.View>
                        ))}
                    </View>
                </View>

                <OnboardingNav
                    currentStep={7}
                    totalSteps={9}
                    onBack={() => router.back()}
                    onNext={() => router.push('/onboarding/handle')}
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
        marginBottom: 32,
    },
    instructionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E6DCCF',
        marginBottom: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    instructionTitle: {
        fontSize: 18,
        fontWeight: '900',
        color: '#2C1810',
        marginTop: 12,
        marginBottom: 8,
        letterSpacing: 1,
    },
    instructionText: {
        fontSize: 14,
        color: '#5D4037',
        textAlign: 'center',
        lineHeight: 22,
    },
    benefits: {
        gap: 16,
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    benefitIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#FFF0F5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    benefitTitle: {
        fontSize: 14,
        fontWeight: '900',
        color: '#2C1810',
        marginBottom: 2,
    },
    benefitText: {
        fontSize: 12,
        color: '#8B4513',
    },
});
