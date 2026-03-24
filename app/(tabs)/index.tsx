import GrainBackground from '@/components/GrainBackground';
import { supabase } from '@/lib/supabase';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, { FadeInDown, SlideInBottom } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SquadScreen() {
  const [profile, setProfile] = useState<any>(null);
  const [squad, setSquad] = useState<any>(null);
  const [availableSquads, setAvailableSquads] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [newSquadName, setNewSquadName] = useState('');
  const [inputText, setInputText] = useState('');
  const [isGoalDue, setIsGoalDue] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    fetchProfile();

    // Listen for message updates
    const subscription = supabase
      .channel('squad_messages')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages'
      }, (payload) => {
        setMessages(prev => [payload.new, ...prev]);
      })
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profileData } = await supabase
        .from('profiles')
        .select('*, squads(*)')
        .eq('id', user.id)
        .single();

      setProfile(profileData);
      if (profileData?.squad_id) {
        setSquad(profileData.squads);
        fetchMessages(profileData.squad_id);
        checkGoalDue(user.id);
        checkFailures(user.id);
      } else {
        fetchAvailableSquads();
      }
    } catch (error) {
      console.error('Error in fetchProfile:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkFailures = async (userId: string) => {
    const now = new Date();

    const { error } = await supabase
      .from('goals')
      .update({ status: 'failed' })
      .eq('profile_id', userId)
      .eq('status', 'pending')
      .lt('due_date', now.toISOString());

    if (error) console.error('Failure detection error:', error);
  };

  const checkGoalDue = async (userId: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    const { data } = await supabase
      .from('goals')
      .select('*')
      .eq('profile_id', userId)
      .eq('status', 'pending')
      .gte('due_date', today.toISOString())
      .lte('due_date', endOfToday.toISOString());

    setIsGoalDue(!!data && data.length > 0);
  };

  const fetchMessages = async (squadId: string) => {
    const { data } = await supabase
      .from('messages')
      .select('*, profiles(username)')
      .eq('squad_id', squadId)
      .order('created_at', { ascending: false })
      .limit(50);
    setMessages(data || []);
  };

  const handleSendMessage = async (type: 'text' | 'media' = 'text') => {
    if (type === 'text' && !inputText.trim()) return;

    try {
      const { data: message, error } = await supabase
        .from('messages')
        .insert([{
          squad_id: squad.id,
          profile_id: profile.id,
          content: type === 'text' ? inputText : 'Shared proof of goal completion.',
          media_type: type === 'media' ? 'image' : null,
        }])
        .select()
        .single();

      if (error) throw error;

      if (type === 'media') {
        // Find and update the goal
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const { data: dueGoals } = await supabase
          .from('goals')
          .select('*')
          .eq('profile_id', profile.id)
          .eq('status', 'pending')
          .gte('due_date', today.toISOString());

        if (dueGoals && dueGoals.length > 0) {
          await supabase
            .from('goals')
            .update({ status: 'done', verification_message_id: message.id })
            .eq('id', dueGoals[0].id);

          setIsGoalDue(false);
          Alert.alert('Goal Verified', 'Your commitment has been logged.');
        }
      }

      setInputText('');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleJoinSquad = async (squadId: string) => {
    // Existing logic...
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ squad_id: squadId })
        .eq('id', profile.id);

      if (error) throw error;
      fetchProfile();
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const fetchAvailableSquads = async () => {
    const { data } = await supabase
      .from('squads')
      .select('*')
      .order('created_at', { ascending: false });
    setAvailableSquads(data || []);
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

  if (!squad) {
    return (
      <GrainBackground>
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>FIND A SQUAD</Text>
            <Text style={styles.subtitle}>Commitment is a team sport.</Text>
          </View>

          <FlatList
            data={availableSquads}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <Animated.View entering={FadeInDown} style={styles.squadCard}>
                <View style={styles.squadInfo}>
                  <Text style={styles.squadName}>{item.name}</Text>
                  <View style={styles.streakBadge}>
                    <MaterialCommunityIcons name="fire" size={14} color="#f59e0b" />
                    <Text style={styles.streakText}>{item.collective_streak || 0}</Text>
                  </View>
                </View>
                <Pressable
                  style={styles.joinButton}
                  onPress={() => handleJoinSquad(item.id)}
                >
                  <Text style={styles.joinButtonText}>JOIN</Text>
                </Pressable>
              </Animated.View>
            )}
          />

          <View style={styles.discoveryFooter}>
            <Pressable
              style={styles.createButton}
              onPress={() => setIsCreating(true)}
            >
              <MaterialCommunityIcons name="plus" size={20} color="#000" />
              <Text style={styles.createButtonText}>CREATE YOUR OWN</Text>
            </Pressable>
          </View>

          {isCreating && (
            <Animated.View entering={SlideInBottom} style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>NEW SQUAD NAME</Text>
                <TextInput
                  style={styles.modalInput}
                  value={newSquadName}
                  onChangeText={setNewSquadName}
                  placeholder="Enter unique name..."
                  placeholderTextColor="#333"
                  autoFocus
                />
                <View style={styles.modalActions}>
                  <Pressable onPress={() => setIsCreating(false)}>
                    <Text style={styles.cancelText}>CANCEL</Text>
                  </Pressable>
                  <Pressable
                    style={styles.confirmButton}
                    onPress={async () => {
                      if (!newSquadName.trim()) return;
                      const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();
                      const { data: newSquad } = await supabase
                        .from('squads')
                        .insert([{ name: newSquadName, invite_code: inviteCode }])
                        .select()
                        .single();
                      if (newSquad) {
                        await supabase.from('profiles').update({ squad_id: newSquad.id }).eq('id', profile.id);
                        fetchProfile();
                      }
                    }}
                  >
                    <Text style={styles.confirmText}>GENERATE</Text>
                  </Pressable>
                </View>
              </View>
            </Animated.View>
          )}
        </SafeAreaView>
      </GrainBackground>
    );
  }

  return (
    <GrainBackground>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
          <View style={styles.chatHeader}>
            <View>
              <Text style={styles.chatTitle}>{squad.name.toUpperCase()}</Text>
              <Text style={styles.memberCount}>SQUAD OS ONLINE</Text>
            </View>
            <View style={styles.chatStats}>
              <MaterialCommunityIcons name="fire" size={16} color="#f59e0b" />
              <Text style={styles.chatStreak}>{squad.collective_streak || 0}</Text>
            </View>
          </View>

          <FlatList
            ref={flatListRef}
            data={messages}
            inverted
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.chatList}
            renderItem={({ item }) => {
              const isMe = item.profile_id === profile.id;
              return (
                <Animated.View
                  entering={FadeInDown}
                  style={[styles.messageRow, isMe ? styles.myMessageRow : styles.otherMessageRow]}
                >
                  {!isMe && <Text style={styles.messageAuthor}>@{item.profiles?.username}</Text>}
                  <View style={[
                    styles.messageBubble,
                    isMe ? styles.myBubble : styles.otherBubble,
                    item.media_type === 'image' && styles.proofBubble
                  ]}>
                    {item.media_type === 'image' && (
                      <MaterialCommunityIcons name="shield-check" size={16} color="#22c55e" style={{ marginBottom: 4 }} />
                    )}
                    <Text style={[styles.messageText, isMe ? styles.myText : styles.otherText]}>
                      {item.content}
                    </Text>
                  </View>
                </Animated.View>
              );
            }}
          />

          <View style={styles.inputArea}>
            <View style={styles.inputWrapper}>
              {isGoalDue && (
                <Pressable
                  style={styles.proofButton}
                  onPress={() => handleSendMessage('media')}
                >
                  <MaterialCommunityIcons name="camera" size={24} color="#22c55e" />
                </Pressable>
              )}
              <TextInput
                style={styles.chatInput}
                value={inputText}
                onChangeText={setInputText}
                placeholder="Social accountability starts here..."
                placeholderTextColor="#333"
                multiline
              />
              <Pressable
                style={styles.sendButton}
                onPress={() => handleSendMessage('text')}
              >
                <MaterialCommunityIcons name="send" size={20} color="#22c55e" />
              </Pressable>
            </View>
          </View>
          <View style={{ height: 100 }} />
        </KeyboardAvoidingView>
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
    paddingHorizontal: 20,
    paddingBottom: 160,
    gap: 12,
  },
  squadCard: {
    backgroundColor: '#0a0a0a',
    borderWidth: 1,
    borderColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  squadInfo: {
    flex: 1,
    gap: 4,
  },
  squadName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  streakText: {
    color: '#f59e0b',
    fontWeight: '700',
    fontSize: 12,
  },
  joinButton: {
    backgroundColor: '#111',
    borderWidth: 1,
    borderColor: '#22c55e',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  joinButtonText: {
    color: '#22c55e',
    fontWeight: '900',
    fontSize: 12,
  },
  discoveryFooter: {
    padding: 24,
    paddingBottom: 100,
  },
  createButton: {
    backgroundColor: '#22c55e',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 12,
    gap: 10,
  },
  createButtonText: {
    color: '#000',
    fontWeight: '900',
    letterSpacing: 1,
  },
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#111',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 32,
    gap: 24,
  },
  modalTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 2,
  },
  modalInput: {
    fontSize: 24,
    color: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#22c55e',
    paddingVertical: 12,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cancelText: {
    color: '#666',
    fontWeight: '700',
  },
  confirmButton: {
    backgroundColor: '#22c55e',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  confirmText: {
    color: '#000',
    fontWeight: '900',
  },
  chatHeader: {
    padding: 20,
    backgroundColor: '#050505',
    borderBottomWidth: 1,
    borderBottomColor: '#111',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chatTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
  memberCount: {
    color: '#22c55e',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 2,
  },
  chatStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#111',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  chatStreak: {
    color: '#f59e0b',
    fontWeight: '900',
    fontSize: 14,
  },
  chatList: {
    padding: 20,
    paddingBottom: 40,
  },
  messageRow: {
    marginBottom: 16,
    maxWidth: '80%',
  },
  myMessageRow: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  otherMessageRow: {
    alignSelf: 'flex-start',
  },
  messageAuthor: {
    color: '#444',
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 4,
    marginLeft: 4,
  },
  messageBubble: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  myBubble: {
    backgroundColor: '#1a1a1a',
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: '#0a0a0a',
    borderWidth: 1,
    borderColor: '#111',
    borderBottomLeftRadius: 4,
  },
  proofBubble: {
    borderColor: '#22c55e',
    borderWidth: 0.5,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  myText: {
    color: '#eee',
  },
  otherText: {
    color: '#999',
  },
  inputArea: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0a0a0a',
    borderWidth: 1,
    borderColor: '#1a1a1a',
    borderRadius: 24,
    paddingHorizontal: 8,
    paddingVertical: 6,
    gap: 4,
  },
  chatInput: {
    flex: 1,
    color: '#fff',
    paddingHorizontal: 12,
    maxHeight: 100,
    fontSize: 14,
  },
  sendButton: {
    padding: 10,
  },
  proofButton: {
    padding: 8,
    backgroundColor: '#0f1f14',
    borderRadius: 20,
  },
});
