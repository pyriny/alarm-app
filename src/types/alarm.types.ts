// 알람 관련 타입 정의

export type RepeatType = 'once' | 'daily' | 'weekly' | 'weekdays' | 'weekends' | 'custom';

export type AlarmCategory = 'school' | 'work' | 'appointment' | 'exercise' | 'meeting' | 'other';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface Location {
  name: string;
  address?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Alarm {
  id: string;
  title: string;
  targetTime: Date;
  preparationTime: number; // 분
  travelTime: number; // 분
  bufferTime: number; // 분
  
  // 계산된 시간
  startPrepareTime: Date;
  startLeaveTime: Date;
  
  // 반복 설정
  repeat: RepeatType;
  repeatDays?: number[]; // 0=일, 1=월, ..., 6=토
  
  // 카테고리 및 중요도
  category: AlarmCategory;
  priority: Priority;
  
  // 위치 (선택)
  location?: Location;
  
  // 상태
  isActive: boolean;
  isCompleted: boolean;
  
  // 메타데이터
  createdAt: Date;
  updatedAt: Date;
}

export type NotificationType = 'prepare' | 'leave' | 'arrive' | 'reminder';

export interface NotificationConfig {
  id: string;
  alarmId: string;
  type: NotificationType;
  scheduledTime: Date;
  title: string;
  body: string;
  icon?: string;
  requireInteraction: boolean;
  isSent: boolean;
}

export type PersonaType = 'middle-school' | 'high-school' | 'university' | 'job-seeker' | 'worker';

export interface UserSettings {
  theme: 'light' | 'dark' | 'auto';
  defaultPreparationTime: number;
  defaultBufferTime: number;
  notificationSound: boolean;
  notificationVibration: boolean;
  persona?: PersonaType;
}

