import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { ActivityType, PracticeSession, ACTIVITY_COLORS, ACTIVITY_LABELS } from '../lib/types';
import { getSessionsByDate, saveSession, deleteSession } from '../lib/storage';
import ActiveSession from '../components/ActiveSession';
import SessionCard from '../components/SessionCard';

function getTodayDate(): string {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

export default function LogScreen() {
  const [activeActivity, setActiveActivity] = useState<ActivityType | null>(null);
  const [todaySessions, setTodaySessions] = useState<PracticeSession[]>([]);

  const loadToday = useCallback(async () => {
    const sessions = await getSessionsByDate(getTodayDate());
    setTodaySessions(sessions.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadToday();
    }, [loadToday])
  );

  const handleStart = (activity: ActivityType) => {
    setActiveActivity(activity);
  };

  const handleStop = async (durationMinutes: number, notes: string) => {
    const session: PracticeSession = {
      id: Date.now().toString(),
      activity: activeActivity!,
      date: getTodayDate(),
      durationMinutes,
      notes: notes || undefined,
      createdAt: new Date().toISOString(),
    };
    await saveSession(session);
    setActiveActivity(null);
    loadToday();
  };

  const handleCancel = () => {
    setActiveActivity(null);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete Session', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteSession(id);
          loadToday();
        },
      },
    ]);
  };

  const todayTotal = todaySessions.reduce((sum, s) => sum + s.durationMinutes, 0);

  return (
    <View style={styles.container}>
      {activeActivity ? (
        <ActiveSession
          activity={activeActivity}
          onStop={handleStop}
          onCancel={handleCancel}
        />
      ) : (
        <View style={styles.buttonsSection}>
          <Text style={styles.prompt}>Start a practice session</Text>
          <View style={styles.buttonRow}>
            {(['putting', 'chipping', 'driving'] as ActivityType[]).map((act) => (
              <TouchableOpacity
                key={act}
                style={[styles.activityBtn, { backgroundColor: ACTIVITY_COLORS[act] }]}
                onPress={() => handleStart(act)}
              >
                <Text style={styles.activityBtnText}>
                  {ACTIVITY_LABELS[act]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <View style={styles.todayHeader}>
        <Text style={styles.todayTitle}>Today's Sessions</Text>
        {todayTotal > 0 && (
          <Text style={styles.todayTotal}>{todayTotal} min total</Text>
        )}
      </View>

      {todaySessions.length === 0 ? (
        <Text style={styles.empty}>No sessions yet today. Get practicing!</Text>
      ) : (
        <FlatList
          data={todaySessions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <SessionCard session={item} onDelete={handleDelete} />
          )}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7f5',
    padding: 16,
  },
  buttonsSection: {
    marginBottom: 20,
  },
  prompt: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  activityBtn: {
    flex: 1,
    paddingVertical: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  todayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  todayTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  todayTotal: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '600',
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    marginTop: 30,
    fontSize: 15,
  },
  list: {
    paddingBottom: 20,
  },
});
