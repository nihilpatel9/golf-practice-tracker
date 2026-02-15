import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { PracticeSession, ActivityType, ACTIVITY_COLORS, ACTIVITY_LABELS } from '../lib/types';
import { getAllSessions } from '../lib/storage';
import WeeklyChart from '../components/WeeklyChart';

function getMonday(d: Date): Date {
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d);
  monday.setDate(diff);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function formatDate(d: Date): string {
  return d.toISOString().split('T')[0];
}

function addDays(d: Date, n: number): Date {
  const result = new Date(d);
  result.setDate(result.getDate() + n);
  return result;
}

function getWeekLabel(monday: Date): string {
  const month = monday.toLocaleString('default', { month: 'short' });
  return `${month} ${monday.getDate()}`;
}

function computeStreak(sessions: PracticeSession[]): number {
  if (sessions.length === 0) return 0;

  const uniqueDates = [...new Set(sessions.map((s) => s.date))].sort().reverse();
  const today = formatDate(new Date());
  const yesterday = formatDate(addDays(new Date(), -1));

  if (uniqueDates[0] !== today && uniqueDates[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 1; i < uniqueDates.length; i++) {
    const prev = new Date(uniqueDates[i - 1]);
    const curr = new Date(uniqueDates[i]);
    const diffDays = (prev.getTime() - curr.getTime()) / (1000 * 60 * 60 * 24);
    if (Math.round(diffDays) === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

interface WeekData {
  label: string;
  putting: number;
  chipping: number;
  driving: number;
  total: number;
}

export default function StatsScreen() {
  const [weekData, setWeekData] = useState<WeekData[]>([]);
  const [currentWeek, setCurrentWeek] = useState<WeekData>({
    label: '',
    putting: 0,
    chipping: 0,
    driving: 0,
    total: 0,
  });
  const [streak, setStreak] = useState(0);

  useFocusEffect(
    useCallback(() => {
      loadStats();
    }, [])
  );

  const loadStats = async () => {
    const sessions = await getAllSessions();
    setStreak(computeStreak(sessions));

    const today = new Date();
    const thisMonday = getMonday(today);
    const weeks: WeekData[] = [];

    for (let w = 3; w >= 0; w--) {
      const monday = addDays(thisMonday, -7 * w);
      const sunday = addDays(monday, 6);
      const start = formatDate(monday);
      const end = formatDate(sunday);
      const label = getWeekLabel(monday);

      const weekSessions = sessions.filter(
        (s) => s.date >= start && s.date <= end
      );

      const data: WeekData = {
        label,
        putting: 0,
        chipping: 0,
        driving: 0,
        total: 0,
      };

      for (const s of weekSessions) {
        data[s.activity as ActivityType] += s.durationMinutes;
        data.total += s.durationMinutes;
      }

      weeks.push(data);
    }

    setWeekData(weeks);
    setCurrentWeek(weeks[weeks.length - 1]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.streakCard}>
        <Text style={styles.streakNumber}>{streak}</Text>
        <Text style={styles.streakLabel}>
          day streak{streak !== 1 ? '' : ''}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>This Week</Text>
      <View style={styles.summaryCard}>
        <Text style={styles.totalMinutes}>{currentWeek.total} minutes</Text>
        <View style={styles.breakdownRow}>
          {(['putting', 'chipping', 'driving'] as ActivityType[]).map((act) => (
            <View key={act} style={styles.breakdownItem}>
              <View
                style={[
                  styles.breakdownDot,
                  { backgroundColor: ACTIVITY_COLORS[act] },
                ]}
              />
              <Text style={styles.breakdownText}>
                {ACTIVITY_LABELS[act]}: {currentWeek[act]}m
              </Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.sectionTitle}>4-Week History</Text>
      <WeeklyChart weeks={weekData} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7f5',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  streakCard: {
    backgroundColor: '#2E7D32',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  streakNumber: {
    fontSize: 48,
    fontWeight: '700',
    color: '#fff',
  },
  streakLabel: {
    fontSize: 16,
    color: '#c8e6c9',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  totalMinutes: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 12,
  },
  breakdownRow: {
    gap: 8,
  },
  breakdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  breakdownDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  breakdownText: {
    fontSize: 15,
    color: '#555',
  },
});
