import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ActivityType, ACTIVITY_COLORS, ACTIVITY_LABELS } from '../lib/types';

interface WeekData {
  label: string;
  putting: number;
  chipping: number;
  driving: number;
  total: number;
}

interface Props {
  weeks: WeekData[];
}

export default function WeeklyChart({ weeks }: Props) {
  const maxTotal = Math.max(...weeks.map((w) => w.total), 1);

  return (
    <View style={styles.container}>
      {weeks.map((week, i) => (
        <View key={i} style={styles.weekRow}>
          <Text style={styles.weekLabel}>{week.label}</Text>
          <View style={styles.barContainer}>
            {(['putting', 'chipping', 'driving'] as ActivityType[]).map((act) => {
              const value = week[act];
              if (value === 0) return null;
              const widthPercent = (value / maxTotal) * 100;
              return (
                <View
                  key={act}
                  style={[
                    styles.barSegment,
                    {
                      backgroundColor: ACTIVITY_COLORS[act],
                      width: `${widthPercent}%`,
                    },
                  ]}
                />
              );
            })}
          </View>
          <Text style={styles.totalText}>{week.total}m</Text>
        </View>
      ))}
      <View style={styles.legend}>
        {(['putting', 'chipping', 'driving'] as ActivityType[]).map((act) => (
          <View key={act} style={styles.legendItem}>
            <View
              style={[styles.legendDot, { backgroundColor: ACTIVITY_COLORS[act] }]}
            />
            <Text style={styles.legendText}>{ACTIVITY_LABELS[act]}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  weekRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  weekLabel: {
    width: 70,
    fontSize: 13,
    color: '#555',
  },
  barContainer: {
    flex: 1,
    flexDirection: 'row',
    height: 22,
    backgroundColor: '#f0f0f0',
    borderRadius: 6,
    overflow: 'hidden',
  },
  barSegment: {
    height: '100%',
  },
  totalText: {
    width: 45,
    textAlign: 'right',
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    gap: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 12,
    color: '#666',
  },
});
