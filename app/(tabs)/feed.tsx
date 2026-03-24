import GrainBackground from '@/components/GrainBackground';
import { supabase } from '@/lib/supabase';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Dimensions,
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

export default function FeedScreen() {
    const [feed, setFeed] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFeed();
    }, []);

    const fetchFeed = async () => {
        try {
            // Fetch messages that are 'media' types (proof)
            const { data } = await supabase
                .from('messages')
                .select('*, profiles(username), squads(name)')
                .not('media_type', 'is', null)
                .order('created_at', { ascending: false })
                .limit(20);

            setFeed(data || []);
        } catch (error) {
            console.error('Error fetching feed:', error);
        } finally {
            setLoading(false);
        }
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
                <View style={styles.header}>
                    <Text style={styles.title}>INSPIRATION</Text>
                    <Text style={styles.subtitle}>Watch the 1% win.</Text>
                </View>

                <FlatList
                    data={feed}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.list}
                    snapToInterval={height * 0.4}
                    decelerationRate="fast"
                    renderItem={({ item }) => (
                        <Animated.View entering={FadeIn} style={styles.feedCard}>
                            <View style={styles.mediaPlaceholder}>
                                <MaterialCommunityIcons name="image-outline" size={48} color="#111" />
                                <View style={styles.verifyBadge}>
                                    <MaterialCommunityIcons name="check-decagram" size={16} color="#000" />
                                    <Text style={styles.verifyText}>VERIFIED PROOF</Text>
                                </View>
                            </View>

                            <View style={styles.cardContent}>
                                <View style={styles.authorRow}>
                                    <Text style={styles.authorName}>@{item.profiles?.username}</Text>
                                    <View style={styles.squadBadge}>
                                        <Text style={styles.squadName}>{item.squads?.name}</Text>
                                    </View>
                                </View>
                                <Text style={styles.caption}>{item.content}</Text>
                                <Text style={styles.timestamp}>
                                    {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </Text>
                            </View>
                        </Animated.View>
                    )}
                    ListEmptyComponent={() => (
                        <View style={styles.empty}>
                            <MaterialCommunityIcons name="lightning-bolt-outline" size={48} color="#111" />
                            <Text style={styles.emptyText}>Feed is gathering proof...</Text>
                        </View>
                    )}
                />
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
    header: {
        padding: 24,
        paddingTop: 40,
    },
    title: {
        fontSize: 32,
        fontWeight: '900',
        color: '#fff',
        letterSpacing: 2,
    },
    subtitle: {
        color: '#666',
        fontSize: 14,
        marginTop: 4,
    },
    list: {
        padding: 20,
        paddingBottom: 120,
        gap: 20,
    },
    feedCard: {
        backgroundColor: '#0a0a0a',
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#1a1a1a',
        height: height * 0.35,
    },
    mediaPlaceholder: {
        flex: 1,
        backgroundColor: '#050505',
        alignItems: 'center',
        justifyContent: 'center',
    },
    verifyBadge: {
        position: 'absolute',
        top: 20,
        right: 20,
        backgroundColor: '#22c55e',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    verifyText: {
        color: '#000',
        fontSize: 8,
        fontWeight: '900',
    },
    cardContent: {
        padding: 20,
        gap: 8,
    },
    authorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    authorName: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '800',
    },
    squadBadge: {
        backgroundColor: '#111',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#222',
    },
    squadName: {
        color: '#666',
        fontSize: 10,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    caption: {
        color: '#999',
        fontSize: 13,
        lineHeight: 18,
    },
    timestamp: {
        color: '#333',
        fontSize: 10,
        fontWeight: '600',
    },
    empty: {
        alignItems: 'center',
        paddingTop: 100,
        opacity: 0.5,
    },
    emptyText: {
        color: '#666',
        fontSize: 14,
        marginTop: 12,
        fontWeight: '700',
    }
});
