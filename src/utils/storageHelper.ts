import { Alarm, UserSettings } from '../types/alarm.types';

const STORAGE_KEYS = {
  ALARMS: 'readygo_alarms',
  SETTINGS: 'readygo_settings',
  HISTORY: 'readygo_history'
};

/**
 * 알람 저장
 */
export function saveAlarms(alarms: Alarm[]): void {
  try {
    const serialized = JSON.stringify(alarms);
    localStorage.setItem(STORAGE_KEYS.ALARMS, serialized);
  } catch (error) {
    console.error('Failed to save alarms:', error);
  }
}

/**
 * 알람 불러오기
 */
export function loadAlarms(): Alarm[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.ALARMS);
    if (!data) return [];
    
    const parsed = JSON.parse(data);
    // Date 객체 복원
    return parsed.map((alarm: any) => ({
      ...alarm,
      targetTime: new Date(alarm.targetTime),
      startPrepareTime: new Date(alarm.startPrepareTime),
      startLeaveTime: new Date(alarm.startLeaveTime),
      createdAt: new Date(alarm.createdAt),
      updatedAt: new Date(alarm.updatedAt)
    }));
  } catch (error) {
    console.error('Failed to load alarms:', error);
    return [];
  }
}

/**
 * 설정 저장
 */
export function saveSettings(settings: UserSettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
}

/**
 * 설정 불러오기
 */
export function loadSettings(): UserSettings {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Failed to load settings:', error);
  }
  
  // 기본 설정 반환
  return {
    theme: 'auto',
    defaultPreparationTime: 30,
    defaultBufferTime: 5,
    notificationSound: true,
    notificationVibration: true
  };
}

/**
 * 히스토리 저장
 */
export function saveHistory(alarmId: string, success: boolean): void {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
    const history = data ? JSON.parse(data) : {};
    
    if (!history[alarmId]) {
      history[alarmId] = [];
    }
    
    history[alarmId].push({
      date: new Date().toISOString(),
      success
    });
    
    // 최근 30개만 유지
    if (history[alarmId].length > 30) {
      history[alarmId] = history[alarmId].slice(-30);
    }
    
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (error) {
    console.error('Failed to save history:', error);
  }
}

