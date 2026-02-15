import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { PracticeSession, ACTIVITY_COLORS, ACTIVITY_LABELS } from '../lib/types';

interface Props {
  session: PracticeSession;
  onDelete?: (id: string) => void;
}

export default function SessionCard({ session, onDelete }: Props) {
  const color = ACTIVITY_COLORS[session.activity];

  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <View style={styles.row}>
        <Text style={[styles.activity, { color }]}>
          {ACTIVITY_LABELS[session.activity]}
        </Text>
        <Text style={styles.duration}>{session.durationMinutes} min</Text>
      </View>
      {session.notes ? (
        <Text style={styles.notes}>{session.notes}</Text>
      ) : null}
      {onDelete && (
        <TouchableOpacity
          onPress={() => onDelete(session.id)}
          style={styles.deleteBtn}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activity: {
    fontSize: 16,
    fontWeight: '600',
  },
  duration: {
    fontSize: 16,
    fontWeight: '500',
    color: '#555',
  },
  notes: {
    marginTop: 6,
    fontSize: 14,
    color: '#777',
  },
  deleteBtn: {
    marginTop: 8,
    alignSelf: 'flex-end',
  },
  deleteText: {
    color: '#d32f2f',
    fontSize: 13,
  },
});
