import GrainBackground from '@/components/GrainBackground';
import { supabase } from '@/lib/supabase';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const DAYS_OF_WEEK = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export default function CalendarScreen() {
    const [goals, setGoals] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [isAdding, setIsAdding] = useState(false);
    const [newGoal, setNewGoal] = useState({ title: '', description: '' });

    useEffect(() => {
        fetchGoals();
    }, [currentDate]);

    const fetchGoals = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            // Fetch goals for the visible month and a bit beyond
            const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
            const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);

            const { data } = await supabase
                .from('goals')
                .select('*')
                .eq('profile_id', user.id)
                .gte('due_date', firstDayOfMonth.toISOString())
                .lte('due_date', lastDayOfMonth.toISOString())
                .order('due_date', { ascending: true });

            setGoals(data || []);
        } catch (error) {
            console.error('Error fetching goals:', error);
        } finally {
            setLoading(false);
        }
    };

    const calendarDays = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        // First day of the month
        const firstDay = new Date(year, month, 1);
        // Last day of the month
        const lastDay = new Date(year, month + 1, 0);

        // Days from prev month to fill the first week
        let startDayOffset = firstDay.getDay() - 1; // 0 for Monday, 6 for Sunday
        if (startDayOffset < 0) startDayOffset = 6; // Sunday fix

        const days = [];

        // Previous month's trailing days
        const prevMonthLastDay = new Date(year, month, 0).getDate();
        for (let i = startDayOffset - 1; i >= 0; i--) {
            days.push({
                day: prevMonthLastDay - i,
                month: month - 1,
                year,
                isCurrentMonth: false,
            });
        }

        // Current month's days
        for (let i = 1; i <= lastDay.getDate(); i++) {
            days.push({
                day: i,
                month,
                year,
                isCurrentMonth: true,
            });
        }

        // Next month's trailing days to fill the grid (6 rows of 7)
        const remainingDays = 42 - days.length;
        for (let i = 1; i <= remainingDays; i++) {
            days.push({
                day: i,
                month: month + 1,
                year,
                isCurrentMonth: false,
            });
        }

        return days;
    }, [currentDate]);

    const handleAddGoal = async () => {
        if (!newGoal.title.trim()) return;

        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            // Set due date to end of the selected date
            const dueDate = new Date(selectedDate);
            dueDate.setHours(23, 59, 59, 999);

            const { error } = await supabase
                .from('goals')
                .insert([{
                    profile_id: user.id,
                    title: newGoal.title,
                    description: newGoal.description,
                    due_date: dueDate.toISOString(),
                }]);

            if (error) throw error;

            setIsAdding(false);
            setNewGoal({ title: '', description: '' });
            fetchGoals();
        } catch (error: any) {
            Alert.alert('Error', error.message);
        }
    };

    const getDayStatus = (dayObj: any) => {
        const dayDate = new Date(dayObj.year, dayObj.month, dayObj.day);
        dayDate.setHours(0, 0, 0, 0);

        const dayGoals = goals.filter(g => {
            const goalDate = new Date(g.due_date);
            goalDate.setHours(0, 0, 0, 0);
            return goalDate.getTime() === dayDate.getTime();
        });

        if (dayGoals.length === 0) return null;

        if (dayGoals.some(g => g.status === 'failed')) return 'failed';
        if (dayGoals.every(g => g.status === 'done')) return 'done';
        return 'pending';
    };

    const selectedDateGoals = useMemo(() => {
        return goals.filter(g => {
            const goalDate = new Date(g.due_date);
            const sDate = new Date(selectedDate);
            return goalDate.getFullYear() === sDate.getFullYear() &&
                goalDate.getMonth() === sDate.getMonth() &&
                goalDate.getDate() === sDate.getDate();
        });
    }, [goals, selectedDate]);

    const changeMonth = (offset: number) => {
        const nextMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1);
        setCurrentDate(nextMonth);
    };

    const isSameDay = (d1: Date, d2: Date) => {
        return d1.getFullYear() === d2.getFullYear() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getDate() === d2.getDate();
    };

    if (loading && goals.length === 0) {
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
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    {/* Header */}
                    <View style={styles.header}>
                        <View>
                            <Text style={styles.title}>CALENDAR</Text>
                            <Text style={styles.subtitle}>Social Accountability Grid</Text>
                        </View>
                        <View style={styles.monthSelector}>
                            <Pressable onPress={() => changeMonth(-1)} style={styles.navButton}>
                                <MaterialCommunityIcons name="chevron-left" size={24} color="#fff" />
                            </Pressable>
                            <Text style={styles.monthLabel}>
                                {currentDate.toLocaleString('default', { month: 'short' }).toUpperCase()} {currentDate.getFullYear()}
                            </Text>
                            <Pressable onPress={() => changeMonth(1)} style={styles.navButton}>
                                <MaterialCommunityIcons name="chevron-right" size={24} color="#fff" />
                            </Pressable>
                        </View>
                    </View>

                    {/* Calendar Grid */}
                    <View style={styles.calendarContainer}>
                        <View style={styles.weekHeader}>
                            {DAYS_OF_WEEK.map(day => (
                                <Text key={day} style={styles.weekHeaderText}>{day}</Text>
                            ))}
                        </View>
                        <View style={styles.daysGrid}>
                            {calendarDays.map((dayObj, index) => {
                                const status = getDayStatus(dayObj);
                                const isSelected = isSameDay(new Date(dayObj.year, dayObj.month, dayObj.day), selectedDate);
                                const isToday = isSameDay(new Date(dayObj.year, dayObj.month, dayObj.day), new Date());

                                return (
                                    <Pressable
                                        key={index}
                                        style={[
                                            styles.dayCell,
                                            isSelected && styles.selectedCell,
                                            !dayObj.isCurrentMonth && styles.otherMonthCell
                                        ]}
                                        onPress={() => setSelectedDate(new Date(dayObj.year, dayObj.month, dayObj.day))}
                                    >
                                        <Text style={[
                                            styles.dayText,
                                            isToday && styles.todayText,
                                            isSelected && styles.selectedDayText
                                        ]}>
                                            {dayObj.day}
                                        </Text>
                                        {status && (
                                            <View style={[
                                                styles.statusIndicator,
                                                { backgroundColor: status === 'done' ? '#22c55e' : status === 'failed' ? '#ef4444' : '#f59e0b' }
                                            ]} />
                                        )}
                                    </Pressable>
                                );
                            })}
                        </View>
                    </View>

                    {/* Selected Date Goals */}
                    <View style={styles.selectedDateHeader}>
                        <Text style={styles.selectedDateLabel}>
                            {selectedDate.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase()}
                        </Text>
                    </View>

                    <View style={styles.goalList}>
                        {selectedDateGoals.length > 0 ? (
                            selectedDateGoals.map((item) => (
                                <Animated.View key={item.id} entering={FadeInDown} style={styles.goalCard}>
                                    <View style={[
                                        styles.goalStatusDot,
                                        { backgroundColor: item.status === 'done' ? '#22c55e' : item.status === 'failed' ? '#ef4444' : '#f59e0b' }
                                    ]} />
                                    <View style={styles.goalInfo}>
                                        <Text style={styles.goalTitle}>{item.title}</Text>
                                        <Text style={styles.goalStatusText}>
                                            {item.status.toUpperCase()}
                                        </Text>
                                    </View>
                                    <MaterialCommunityIcons
                                        name={item.status === 'done' ? "check-decagram" : item.status === 'failed' ? "skull" : "clock-outline"}
                                        size={24}
                                        color={item.status === 'done' ? '#22c55e' : item.status === 'failed' ? '#ef4444' : '#f59e0b'}
                                    />
                                </Animated.View>
                            ))
                        ) : (
                            <View style={styles.empty}>
                                <MaterialCommunityIcons name="calendar-blank" size={32} color="#111" />
                                <Text style={styles.emptyText}>No commitments for this day.</Text>
                            </View>
                        )}
                    </View>

                    <View style={{ height: 120 }} />
                </ScrollView>

                <View style={styles.fabContainer}>
                    <Pressable style={styles.fab} onPress={() => setIsAdding(true)}>
                        <MaterialCommunityIcons name="plus" size={32} color="#000" />
                    </Pressable>
                </View>

                <Modal visible={isAdding} transparent animationType="slide">
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>NEW COMMITMENT ON {selectedDate.toLocaleDateString().toUpperCase()}</Text>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>WHAT IS THE GOAL?</Text>
                                <TextInput
                                    style={styles.input}
                                    value={newGoal.title}
                                    onChangeText={(t) => setNewGoal({ ...newGoal, title: t })}
                                    placeholder="e.g. 5AM Gym Session"
                                    placeholderTextColor="#333"
                                    autoFocus
                                />
                            </View>

                            <View style={styles.modalActions}>
                                <Pressable onPress={() => setIsAdding(false)}>
                                    <Text style={styles.cancelText}>ABORT</Text>
                                </Pressable>
                                <Pressable style={styles.confirmButton} onPress={handleAddGoal}>
                                    <Text style={styles.confirmText}>LOCK IT IN</Text>
                                </Pressable>
                            </View>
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
    scrollContent: {
        paddingBottom: 20,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        padding: 24,
        paddingTop: 40,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: '900',
        color: '#fff',
        letterSpacing: 1,
    },
    subtitle: {
        color: '#444',
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 2,
        textTransform: 'uppercase',
    },
    monthSelector: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#0a0a0a',
        borderRadius: 20,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderWidth: 1,
        borderColor: '#111',
    },
    monthLabel: {
        color: '#fff',
        fontWeight: '900',
        fontSize: 12,
        marginHorizontal: 12,
        letterSpacing: 1,
    },
    navButton: {
        padding: 4,
    },
    calendarContainer: {
        paddingHorizontal: 16,
        marginBottom: 24,
    },
    weekHeader: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    weekHeaderText: {
        flex: 1,
        textAlign: 'center',
        color: '#333',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 1,
    },
    daysGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        backgroundColor: '#050505',
        borderRadius: 24,
        padding: 8,
        borderWidth: 1,
        borderColor: '#0a0a0a',
    },
    dayCell: {
        width: '14.28%',
        aspectRatio: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
        gap: 4,
    },
    otherMonthCell: {
        opacity: 0.15,
    },
    selectedCell: {
        backgroundColor: '#111',
        borderWidth: 1,
        borderColor: '#22c55e',
    },
    dayText: {
        color: '#666',
        fontSize: 14,
        fontWeight: '700',
    },
    todayText: {
        color: '#fff',
    },
    selectedDayText: {
        color: '#22c55e',
        fontWeight: '900',
    },
    statusIndicator: {
        width: 4,
        height: 4,
        borderRadius: 2,
    },
    selectedDateHeader: {
        paddingHorizontal: 24,
        marginBottom: 16,
    },
    selectedDateLabel: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 2,
        opacity: 0.5,
    },
    goalList: {
        paddingHorizontal: 24,
        gap: 12,
    },
    goalCard: {
        backgroundColor: '#0a0a0a',
        borderWidth: 1,
        borderColor: '#111',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    goalStatusDot: {
        width: 6,
        height: 24,
        borderRadius: 3,
        marginRight: 16,
    },
    goalInfo: {
        flex: 1,
    },
    goalTitle: {
        color: '#eee',
        fontSize: 15,
        fontWeight: '800',
    },
    goalStatusText: {
        color: '#444',
        fontSize: 8,
        fontWeight: '900',
        marginTop: 4,
        letterSpacing: 1,
    },
    empty: {
        padding: 32,
        alignItems: 'center',
        backgroundColor: '#050505',
        borderRadius: 16,
        borderStyle: 'dashed',
        borderWidth: 1,
        borderColor: '#111',
    },
    emptyText: {
        color: '#222',
        fontSize: 12,
        fontWeight: '700',
        marginTop: 8,
        textTransform: 'uppercase',
    },
    fabContainer: {
        position: 'absolute',
        bottom: 100,
        right: 24,
    },
    fab: {
        backgroundColor: '#22c55e',
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        shadowColor: '#22c55e',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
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
        gap: 24,
        borderWidth: 1,
        borderColor: '#111',
    },
    modalTitle: {
        color: '#22c55e',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 2,
    },
    inputGroup: {
        gap: 12,
    },
    label: {
        fontSize: 18,
        color: '#fff',
        fontWeight: '900',
        letterSpacing: 1,
    },
    input: {
        fontSize: 16,
        color: '#fff',
        backgroundColor: '#111',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: '#1a1a1a',
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
    },
    cancelText: {
        color: '#444',
        fontWeight: '900',
        fontSize: 12,
        letterSpacing: 1,
    },
    confirmButton: {
        backgroundColor: '#22c55e',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
    },
    confirmText: {
        color: '#000',
        fontWeight: '900',
        letterSpacing: 1,
    },
});
