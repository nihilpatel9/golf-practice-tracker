import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { ActivityType, ACTIVITY_COLORS, ACTIVITY_LABELS } from '../lib/types';

interface Props {
  activity: ActivityType;
  onStop: (durationMinutes: number, notes: string) => void;
  onCancel: () => void;
}

export default function ActiveSession({ activity, onStop, onCancel }: Props) {
  const [seconds, setSeconds] = useState(0);
  const [notes, setNotes] = useState('');
  const [isStopped, setIsStopped] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleStop = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsStopped(true);
  };

  const handleSave = () => {
    const minutes = Math.max(1, Math.round(seconds / 60));
    onStop(minutes, notes.trim());
  };

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    const pad = (n: number) => n.toString().padStart(2, '0');
    return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  };

  const color = ACTIVITY_COLORS[activity];

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color }]}>
        {ACTIVITY_LABELS[activity]}
      </Text>
      <Text style={styles.timer}>{formatTime(seconds)}</Text>

      {!isStopped ? (
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.stopBtn, { backgroundColor: color }]}
            onPress={handleStop}
          >
            <Text style={styles.stopText}>Stop</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.saveSection}>
          <TextInput
            style={styles.notesInput}
            placeholder="Notes (optional)"
            placeholderTextColor="#999"
            value={notes}
            onChangeText={setNotes}
            multiline
          />
          <TouchableOpacity
            style={[styles.saveBtn, { backgroundColor: color }]}
            onPress={handleSave}
          >
            <Text style={styles.saveText}>Save Session</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  label: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  timer: {
    fontSize: 56,
    fontWeight: '200',
    fontVariant: ['tabular-nums'],
    color: '#222',
    marginBottom: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  stopBtn: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  stopText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  cancelBtn: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#eee',
  },
  cancelText: {
    color: '#666',
    fontSize: 18,
    fontWeight: '500',
  },
  saveSection: {
    width: '100%',
  },
  notesInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    minHeight: 60,
    marginBottom: 14,
    textAlignVertical: 'top',
  },
  saveBtn: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
