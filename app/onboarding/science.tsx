import AnimatedText from '@/components/AnimatedText';
import GrainBackground from '@/components/GrainBackground';
import OnboardingNav from '@/components/OnboardingNav';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';

export default function ScienceScreen() {
    const router = useRouter();

    const connectorStyle = useAnimatedStyle(() => ({
        opacity: withRepeat(
            withTiming(0.3, { duration: 1000 }),
            -1,
            true
        ),
    }));

    return (
        <GrainBackground>
            <StatusBar style="dark" />
            <View style={styles.container}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Icon */}
                    <Animated.View
                        entering={FadeIn.springify().duration(1000).delay(200)}
                        style={styles.iconContainer}
                    >
                        <MaterialCommunityIcons
                            name="brain"
                            size={80}
                            color="#FF2D78"
                        />
                    </Animated.View>

                    {/* Title */}
                    <AnimatedText delay={400} style={styles.title}>
                        THE PROOF
                    </AnimatedText>

                    {/* Body */}
                    <AnimatedText delay={600} style={styles.body}>
                        Behavioral science shows that social commitment boosts goal completion and motivation by{" "}
                        <Text style={styles.highlight}>92%</Text>.{"\n\n"}
                        CommitMate leverages this to create the accountability you need to succeed.
                    </AnimatedText>

                    {/* Diagram */}
                    <Animated.View
                        entering={FadeInDown.duration(800).delay(800)}
                        style={styles.diagram}
                    >
                        <View style={styles.diagramNode}>
                            <MaterialCommunityIcons name="account-group" size={32} color="#FF2D78" />
                            <Text style={styles.nodeLabel}>THE SQUAD</Text>
                        </View>

                        <Animated.View
                            style={[styles.connector, connectorStyle]}
                        >
                            <View style={[styles.line, { backgroundColor: '#FF2D78' }]} />
                            <MaterialCommunityIcons name="arrow-right" size={24} color="#FF2D78" />
                            <View style={[styles.line, { backgroundColor: '#FF2D78' }]} />
                        </Animated.View>

                        <View style={styles.diagramNode}>
                            <MaterialCommunityIcons name="trophy" size={32} color="#FF2D78" />
                            <Text style={styles.nodeLabel}>92% SUCCESS</Text>
                        </View>
                    </Animated.View>

                    {/* Stats */}
                    <Animated.View
                        entering={FadeIn.duration(800).delay(1200)}
                        style={styles.stats}
                    >
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>92%</Text>
                            <Text style={styles.statLabel}>Boost</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>10x</Text>
                            <Text style={styles.statLabel}>Focus</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>0</Text>
                            <Text style={styles.statLabel}>Isolation</Text>
                        </View>
                    </Animated.View>
                </ScrollView>

                <OnboardingNav
                    currentStep={1}
                    totalSteps={9}
                    onBack={() => router.back()}
                    onNext={() => router.push('/onboarding/isolation')}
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
    iconContainer: {
        alignSelf: 'center',
        marginBottom: 32,
    },
    title: {
        fontSize: 34,
        fontWeight: '900',
        color: '#2C1810',
        textAlign: 'center',
        letterSpacing: 4,
        marginBottom: 16,
    },
    body: {
        fontSize: 16,
        color: '#5D4037',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 48,
    },
    highlight: {
        color: '#FF2D78',
        fontWeight: '700',
    },
    diagram: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E6DCCF',
        borderRadius: 8,
        padding: 32,
        marginBottom: 32,
        alignItems: 'center',
    },
    diagramNode: {
        alignItems: 'center',
        gap: 8,
    },
    nodeLabel: {
        fontSize: 10,
        color: '#8B4513',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    connector: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
        gap: 8,
    },
    line: {
        width: 40,
        height: 2,
    },
    stats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E6DCCF',
        borderRadius: 8,
        padding: 24,
        marginBottom: 20,
    },
    statItem: {
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FF2D78',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 10,
        color: '#8B4513',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    statDivider: {
        width: 1,
        backgroundColor: '#E6DCCF',
    },
});
