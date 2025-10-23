import { Preferences } from '@capacitor/preferences';
import { Alarm, UserSettings } from '../types/alarm.types';

const STORAGE_KEYS = {
  ALARMS: 'readygo_alarms',
  SETTINGS: 'readygo_settings',
  HISTORY: 'readygo_history'
};

/**
 * Capacitor Preferences를 사용한 저장소 헬퍼
 * (LocalStorage 대체)
 */

/**
 * 알람 저장
 */
export async function saveAlarms(alarms: Alarm[]): Promise<void> {
  try {
    const serialized = JSON.stringify(alarms);
    await Preferences.set({
      key: STORAGE_KEYS.ALARMS,
      value: serialized
    });
  } catch (error) {
    console.error('Failed to save alarms:', error);
  }
}

/**
 * 알람 불러오기
 */
export async function loadAlarms(): Promise<Alarm[]> {
  try {
    const { value } = await Preferences.get({ key: STORAGE_KEYS.ALARMS });
    if (!value) return [];
    
    const parsed = JSON.parse(value);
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
export async function saveSettings(settings: UserSettings): Promise<void> {
  try {
    await Preferences.set({
      key: STORAGE_KEYS.SETTINGS,
      value: JSON.stringify(settings)
    });
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
}

/**
 * 설정 불러오기
 */
export async function loadSettings(): Promise<UserSettings> {
  try {
    const { value } = await Preferences.get({ key: STORAGE_KEYS.SETTINGS });
    if (value) {
      return JSON.parse(value);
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
export async function saveHistory(alarmId: string, success: boolean): Promise<void> {
  try {
    const { value } = await Preferences.get({ key: STORAGE_KEYS.HISTORY });
    const history = value ? JSON.parse(value) : {};
    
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
    
    await Preferences.set({
      key: STORAGE_KEYS.HISTORY,
      value: JSON.stringify(history)
    });
  } catch (error) {
    console.error('Failed to save history:', error);
  }
}

/**
 * 모든 데이터 삭제
 */
export async function clearAllData(): Promise<void> {
  try {
    await Preferences.clear();
  } catch (error) {
    console.error('Failed to clear data:', error);
  }
}

