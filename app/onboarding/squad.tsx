import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
    FadeIn,
    FadeInDown,
    SlideInRight,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function SquadScreen() {
    const router = useRouter();

    const handleCreateSquad = () => {
        // TODO: Navigate to squad creation flow
        console.log('Create Squad');
    };

    const handleJoinSquad = () => {
        // TODO: Navigate to squad join flow
        console.log('Join Squad');
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
        >
            <StatusBar style="light" />

            {/* Background */}
            <LinearGradient
                colors={['#000000', '#0a0a0a']}
                style={StyleSheet.absoluteFillObject}
            />

            <View style={styles.content}>
                {/* Header */}
                <Animated.View
                    entering={FadeIn.duration(600)}
                    style={styles.header}
                >
                    <View style={styles.progressBar}>
                        <View style={[styles.progressSegment, styles.progressActive]} />
                        <View style={[styles.progressSegment, styles.progressActive]} />
                        <View style={styles.progressSegment} />
                    </View>

                    <Animated.Text
                        entering={FadeInDown.duration(600).delay(200)}
                        style={styles.stepLabel}
                    >
                        Step 2 of 3
                    </Animated.Text>
                </Animated.View>

                {/* Main Content */}
                <Animated.View
                    entering={SlideInRight.duration(700).delay(300)}
                    style={styles.mainContent}
                >
                    <Text style={styles.title}>The Squad Lock</Text>
                    <Text style={styles.subtitle}>
                        You can only belong to <Text style={styles.subtitleHighlight}>ONE squad</Text>.{'\n'}
                        Choose your accountability partners carefully.
                    </Text>

                    {/* Lock Icon Visual */}
                    <Animated.View
                        entering={FadeInDown.duration(800).delay(500)}
                        style={styles.lockContainer}
                    >
                        <View style={styles.lockCircle}>
                            <Text style={styles.lockIcon}>🔒</Text>
                        </View>
                        <Text style={styles.lockLabel}>One Squad. Forever Locked.</Text>
                    </Animated.View>

                    {/* Why This Matters Section */}
                    <Animated.View
                        entering={FadeInDown.duration(600).delay(700)}
                        style={styles.reasonsSection}
                    >
                        <Text style={styles.reasonsTitle}>Why This Matters</Text>

                        <ReasonCard
                            icon="🎯"
                            title="Focus Over Fragmentation"
                            description="Multiple squads = diluted accountability. One squad = concentrated commitment."
                            delay={800}
                        />

                        <ReasonCard
                            icon="⚡"
                            title="Collective Streak"
                            description="When you fail, your entire squad's streak resets. The stakes are real."
                            delay={900}
                        />

                        <ReasonCard
                            icon="🏛️"
                            title="Reputation on the Line"
                            description="Your handle is tied to this squad. Their success is your legacy."
                            delay={1000}
                        />
                    </Animated.View>

                    {/* Warning Box */}
                    <Animated.View
                        entering={FadeInDown.duration(600).delay(1100)}
                        style={styles.warningBox}
                    >
                        <Text style={styles.warningIcon}>⚠️</Text>
                        <Text style={styles.warningText}>
                            Once you join or create a squad, you cannot leave or join another. This is permanent.
                        </Text>
                    </Animated.View>
                </Animated.View>

                {/* Action Buttons */}
                <Animated.View
                    entering={FadeInDown.duration(600).delay(1300)}
                    style={styles.footer}
                >
                    <AnimatedPressable
                        onPress={handleCreateSquad}
                        style={styles.primaryButton}
                    >
                        <LinearGradient
                            colors={['#22c55e', '#16a34a']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.buttonGradient}
                        >
                            <Text style={styles.primaryButtonText}>Create a Squad</Text>
                            <Text style={styles.buttonIcon}>👥</Text>
                        </LinearGradient>
                    </AnimatedPressable>

                    <AnimatedPressable
                        onPress={handleJoinSquad}
                        style={styles.secondaryButton}
                    >
                        <Text style={styles.secondaryButtonText}>Join Existing Squad</Text>
                        <Text style={styles.buttonIcon}>🔗</Text>
                    </AnimatedPressable>

                    <Pressable onPress={() => router.back()}>
                        <Text style={styles.backText}>← Go Back</Text>
                    </Pressable>
                </Animated.View>
            </View>
        </ScrollView>
    );
}

// Reason Card Component
function ReasonCard({
    icon,
    title,
    description,
    delay
}: {
    icon: string;
    title: string;
    description: string;
    delay: number;
}) {
    return (
        <Animated.View
            entering={FadeInDown.duration(600).delay(delay)}
            style={styles.reasonCard}
        >
            <Text style={styles.reasonIcon}>{icon}</Text>
            <View style={styles.reasonContent}>
                <Text style={styles.reasonTitle}>{title}</Text>
                <Text style={styles.reasonDescription}>{description}</Text>
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    scrollContent: {
        flexGrow: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        marginBottom: 40,
    },
    progressBar: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 12,
    },
    progressSegment: {
        flex: 1,
        height: 4,
        backgroundColor: '#1e293b',
        borderRadius: 2,
    },
    progressActive: {
        backgroundColor: '#22c55e',
    },
    stepLabel: {
        fontSize: 14,
        color: '#64748b',
        fontWeight: '600',
    },
    mainContent: {
        flex: 1,
        marginBottom: 32,
    },
    title: {
        fontSize: 36,
        fontWeight: '900',
        color: '#ffffff',
        marginBottom: 12,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: '#94a3b8',
        lineHeight: 24,
        marginBottom: 40,
    },
    subtitleHighlight: {
        color: '#f59e0b',
        fontWeight: '700',
    },
    lockContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    lockCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#0a0a0a',
        borderWidth: 3,
        borderColor: '#f59e0b',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        shadowColor: '#f59e0b',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 10,
    },
    lockIcon: {
        fontSize: 48,
    },
    lockLabel: {
        fontSize: 16,
        fontWeight: '700',
        color: '#f59e0b',
        letterSpacing: 0.5,
    },
    reasonsSection: {
        gap: 16,
        marginBottom: 32,
    },
    reasonsTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#e2e8f0',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    reasonCard: {
        flexDirection: 'row',
        backgroundColor: '#0a0a0a',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#1e293b',
        gap: 16,
    },
    reasonIcon: {
        fontSize: 28,
    },
    reasonContent: {
        flex: 1,
        gap: 4,
    },
    reasonTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#e2e8f0',
    },
    reasonDescription: {
        fontSize: 14,
        color: '#94a3b8',
        lineHeight: 20,
    },
    warningBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#0a0a0a',
        padding: 16,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#ef4444',
        gap: 12,
    },
    warningIcon: {
        fontSize: 20,
    },
    warningText: {
        flex: 1,
        fontSize: 13,
        color: '#cbd5e1',
        lineHeight: 20,
        fontWeight: '600',
    },
    footer: {
        gap: 16,
    },
    primaryButton: {
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#22c55e',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 8,
    },
    buttonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        paddingHorizontal: 32,
        gap: 12,
    },
    primaryButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#ffffff',
    },
    secondaryButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        paddingHorizontal: 32,
        borderRadius: 16,
        backgroundColor: '#0a0a0a',
        borderWidth: 2,
        borderColor: '#334155',
        gap: 12,
    },
    secondaryButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#e2e8f0',
    },
    buttonIcon: {
        fontSize: 20,
    },
    backText: {
        fontSize: 16,
        color: '#64748b',
        textAlign: 'center',
        fontWeight: '600',
    },
});
