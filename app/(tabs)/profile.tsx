import GrainBackground from '@/components/GrainBackground';
import { supabase } from '@/lib/supabase';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
    const [profile, setProfile] = useState<any>(null);
    const [squadMembers, setSquadMembers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedTeammate, setSelectedTeammate] = useState<any>(null);
    const [teammateGoals, setTeammateGoals] = useState<any[]>([]);

    useEffect(() => {
        fetchProfileAndSquad();
    }, []);

    const fetchProfileAndSquad = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data: profileData } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            setProfile(profileData);

            if (profileData?.squad_id) {
                const { data: members } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('squad_id', profileData.squad_id)
                    .neq('id', user.id); // Exclude self
                setSquadMembers(members || []);
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const viewTeammateCalendar = async (member: any) => {
        setSelectedTeammate(member);
        const { data } = await supabase
            .from('goals')
            .select('*')
            .eq('profile_id', member.id)
            .order('due_date', { ascending: true });
        setTeammateGoals(data || []);
    };

    if (loading) {
        return (
            <GrainBackground>
                <View style={styles.center}>
                    <ActivityIndicator color="#22c55e" size="large" />
                </View>
            </GrainBackground>
        );
    }

    return (
        <GrainBackground>
            <SafeAreaView style={styles.container}>
                <ScrollView contentContainerStyle={styles.scroll}>
                    {/* Header/Stats */}
                    <Animated.View entering={FadeIn.duration(800)} style={styles.profileHeader}>
                        <View style={styles.avatarContainer}>
                            <MaterialCommunityIcons name="account" size={60} color="#22c55e" />
                        </View>
                        <Text style={styles.username}>@{profile?.username}</Text>

                        <View style={styles.statsRow}>
                            <View style={styles.statBox}>
                                <Text style={styles.statValue}>{profile?.streak_record || 0}</Text>
                                <Text style={styles.statLabel}>BEST STREAK</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statBox}>
                                <Text style={[styles.statValue, { color: '#ef4444' }]}>
                                    {profile?.shame_count || 0}
                                </Text>
                                <Text style={styles.statLabel}>SHAME COUNT</Text>
                            </View>
                        </View>
                    </Animated.View>

                    {/* Squad Members / Transparency */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>SQUAD TRANSPARENCY</Text>
                        {squadMembers.length > 0 ? (
                            <View style={styles.membersGrid}>
                                {squadMembers.map((member, index) => (
                                    <Animated.View
                                        key={member.id}
                                        entering={FadeInDown.delay(index * 100)}
                                        style={styles.memberCard}
                                    >
                                        <View style={styles.memberMeta}>
                                            <MaterialCommunityIcons name="account-search" size={24} color="#666" />
                                            <Text style={styles.memberName}>@{member.username}</Text>
                                        </View>
                                        <Pressable
                                            style={styles.viewButton}
                                            onPress={() => viewTeammateCalendar(member)}
                                        >
                                            <Text style={styles.viewButtonText}>VIEW CALENDAR</Text>
                                        </Pressable>
                                    </Animated.View>
                                ))}
                            </View>
                        ) : (
                            <View style={styles.emptyCard}>
                                <Text style={styles.emptyText}>No teammates yet.</Text>
                            </View>
                        )}
                    </View>

                    {/* Settings / Actions */}
                    <View style={styles.section}>
                        <Pressable
                            style={styles.logoutButton}
                            onPress={() => supabase.auth.signOut()}
                        >
                            <MaterialCommunityIcons name="logout" size={20} color="#ef4444" />
                            <Text style={styles.logoutText}>SIGN OUT</Text>
                        </Pressable>
                    </View>

                    <View style={{ height: 120 }} />
                </ScrollView>

                {/* Teammate Calendar Modal */}
                <Modal
                    visible={!!selectedTeammate}
                    transparent
                    animationType="slide"
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <View>
                                    <Text style={styles.modalTitle}>@{selectedTeammate?.username}'S CALENDAR</Text>
                                    <Text style={styles.modalSubtitle}>REAL-TIME TRANSPARENCY</Text>
                                </View>
                                <Pressable onPress={() => setSelectedTeammate(null)}>
                                    <MaterialCommunityIcons name="close" size={24} color="#666" />
                                </Pressable>
                            </View>

                            {teammateGoals.length > 0 ? (
                                <View style={styles.goalsList}>
                                    {teammateGoals.map((goal) => (
                                        <View key={goal.id} style={styles.goalItem}>
                                            <View style={[styles.statusDot, { backgroundColor: goal.status === 'done' ? '#22c55e' : goal.status === 'failed' ? '#ef4444' : '#f59e0b' }]} />
                                            <View style={styles.goalMeta}>
                                                <Text style={styles.goalTitle}>{goal.title}</Text>
                                                <Text style={styles.goalDate}>DUE: {new Date(goal.due_date).toLocaleDateString()}</Text>
                                            </View>
                                        </View>
                                    ))}
                                </View>
                            ) : (
                                <View style={styles.emptyGoals}>
                                    <Text style={styles.emptyGoalsText}>No active goals found.</Text>
                                </View>
                            )}

                            <Pressable
                                style={styles.closeButton}
                                onPress={() => setSelectedTeammate(null)}
                            >
                                <Text style={styles.closeButtonText}>CLOSE</Text>
                            </Pressable>
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
        </GrainBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scroll: {
        paddingTop: 20,
    },
    profileHeader: {
        alignItems: 'center',
        paddingHorizontal: 24,
        marginBottom: 40,
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#0a0a0a',
        borderWidth: 2,
        borderColor: '#1a1a1a',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    username: {
        fontSize: 24,
        fontWeight: '900',
        color: '#fff',
        letterSpacing: 2,
        marginBottom: 24,
    },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: '#0a0a0a',
        borderWidth: 1,
        borderColor: '#1a1a1a',
        borderRadius: 16,
        padding: 20,
        width: '100%',
    },
    statBox: {
        flex: 1,
        alignItems: 'center',
        gap: 4,
    },
    statDivider: {
        width: 1,
        height: '100%',
        backgroundColor: '#1a1a1a',
    },
    statValue: {
        fontSize: 24,
        fontWeight: '900',
        color: '#22c55e',
    },
    statLabel: {
        fontSize: 10,
        color: '#666',
        fontWeight: '700',
        letterSpacing: 1,
    },
    section: {
        paddingHorizontal: 24,
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '900',
        color: '#fff',
        letterSpacing: 2,
        marginBottom: 16,
        opacity: 0.5,
    },
    membersGrid: {
        gap: 12,
    },
    memberCard: {
        backgroundColor: '#0a0a0a',
        borderWidth: 1,
        borderColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    memberMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    memberName: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 14,
    },
    viewButton: {
        backgroundColor: '#111',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#333',
    },
    viewButtonText: {
        color: '#666',
        fontSize: 10,
        fontWeight: '800',
    },
    emptyCard: {
        backgroundColor: '#0a0a0a',
        padding: 32,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#111',
    },
    emptyText: {
        color: '#333',
        fontSize: 12,
        fontWeight: '600',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 16,
        backgroundColor: '#100',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#200',
    },
    logoutText: {
        color: '#ef4444',
        fontWeight: '900',
        fontSize: 12,
        letterSpacing: 1,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.9)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#0a0a0a',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        padding: 32,
        minHeight: '60%',
        borderWidth: 1,
        borderColor: '#111',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 32,
    },
    modalTitle: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '900',
        letterSpacing: 1,
    },
    modalSubtitle: {
        color: '#22c55e',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 2,
        marginTop: 4,
    },
    goalsList: {
        gap: 16,
    },
    goalItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#050505',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#111',
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 16,
    },
    goalMeta: {
        flex: 1,
    },
    goalTitle: {
        color: '#eee',
        fontWeight: '700',
        fontSize: 14,
    },
    goalDate: {
        color: '#444',
        fontSize: 10,
        fontWeight: '700',
        marginTop: 4,
    },
    emptyGoals: {
        padding: 40,
        alignItems: 'center',
    },
    emptyGoalsText: {
        color: '#333',
        fontSize: 12,
        fontWeight: '600',
    },
    closeButton: {
        backgroundColor: '#111',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 'auto',
    },
    closeButtonText: {
        color: '#666',
        fontWeight: '900',
        fontSize: 12,
        letterSpacing: 2,
    },
});
