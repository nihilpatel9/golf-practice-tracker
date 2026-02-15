import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Calendar, DateData } from 'react-native-calendars';
import { PracticeSession, ACTIVITY_COLORS, ActivityType } from '../lib/types';
import { getAllSessions, getSessionsByDate } from '../lib/storage';
import SessionCard from '../components/SessionCard';

interface MarkedDates {
  [date: string]: {
    dots: { key: string; color: string }[];
  };
}

export default function CalendarScreen() {
  const [markedDates, setMarkedDates] = useState<MarkedDates>({});
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [daySessions, setDaySessions] = useState<PracticeSession[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadAllMarks();
    }, [])
  );

  const loadAllMarks = async () => {
    const sessions = await getAllSessions();
    const marks: MarkedDates = {};

    for (const s of sessions) {
      if (!marks[s.date]) {
        marks[s.date] = { dots: [] };
      }
      const existing = marks[s.date].dots;
      if (!existing.find((d) => d.key === s.activity)) {
        existing.push({
          key: s.activity,
          color: ACTIVITY_COLORS[s.activity as ActivityType],
        });
      }
    }

    setMarkedDates(marks);
  };

  const handleDayPress = async (day: DateData) => {
    setSelectedDate(day.dateString);
    const sessions = await getSessionsByDate(day.dateString);
    setDaySessions(sessions.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  };

  return (
    <View style={styles.container}>
      <Calendar
        markingType="multi-dot"
        markedDates={{
          ...markedDates,
          ...(selectedDate
            ? {
                [selectedDate]: {
                  ...(markedDates[selectedDate] || {}),
                  dots: markedDates[selectedDate]?.dots || [],
                  selected: true,
                  selectedColor: '#2E7D32',
                } as any,
              }
            : {}),
        }}
        onDayPress={handleDayPress}
        theme={{
          todayTextColor: '#2E7D32',
          arrowColor: '#2E7D32',
          selectedDayBackgroundColor: '#2E7D32',
        }}
      />

      {selectedDate ? (
        <View style={styles.dayDetail}>
          <Text style={styles.dateTitle}>{selectedDate}</Text>
          {daySessions.length === 0 ? (
            <Text style={styles.empty}>No sessions on this day</Text>
          ) : (
            <FlatList
              data={daySessions}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <SessionCard session={item} />}
              contentContainerStyle={styles.list}
            />
          )}
        </View>
      ) : (
        <Text style={styles.hint}>Tap a date to see sessions</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7f5',
  },
  dayDetail: {
    flex: 1,
    padding: 16,
  },
  dateTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  empty: {
    color: '#999',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 16,
  },
  hint: {
    color: '#999',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 24,
  },
  list: {
    paddingBottom: 20,
  },
});
