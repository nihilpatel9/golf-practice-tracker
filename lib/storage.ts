import AsyncStorage from '@react-native-async-storage/async-storage';
import { PracticeSession } from './types';

const STORAGE_KEY = 'golf_practice_sessions';

export async function getAllSessions(): Promise<PracticeSession[]> {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  if (!json) return [];
  return JSON.parse(json) as PracticeSession[];
}

export async function saveSession(session: PracticeSession): Promise<void> {
  const sessions = await getAllSessions();
  sessions.push(session);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

export async function getSessionsByDate(date: string): Promise<PracticeSession[]> {
  const sessions = await getAllSessions();
  return sessions.filter((s) => s.date === date);
}

export async function getSessionsInRange(startDate: string, endDate: string): Promise<PracticeSession[]> {
  const sessions = await getAllSessions();
  return sessions.filter((s) => s.date >= startDate && s.date <= endDate);
}

export async function deleteSession(id: string): Promise<void> {
  const sessions = await getAllSessions();
  const filtered = sessions.filter((s) => s.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
