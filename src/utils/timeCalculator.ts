import { subMinutes, isSameDay, isBefore } from 'date-fns';
import { Alarm } from '../types/alarm.types';

/**
 * 알람 시간 계산
 */
export function calculateAlarmTimes(
  targetTime: Date,
  preparationTime: number,
  travelTime: number,
  bufferTime: number = 0
): {
  startPrepare: Date;
  startLeave: Date;
  warningLeave: Date;
} {
  const totalMinutesBefore = preparationTime + travelTime + bufferTime;
  
  // 준비 시작 시간
  const startPrepare = subMinutes(targetTime, totalMinutesBefore);
  
  // 출발 시간
  const startLeave = subMinutes(targetTime, travelTime + bufferTime);
  
  // 출발 5분 전 경고
  const warningLeave = subMinutes(startLeave, 5);
  
  return {
    startPrepare,
    startLeave,
    warningLeave
  };
}

/**
 * 오늘 발동해야 하는 알람인지 확인
 */
export function shouldTriggerToday(alarm: Alarm): boolean {
  const today = new Date();
  const dayOfWeek = today.getDay();
  
  // 비활성화된 알람은 제외
  if (!alarm.isActive) return false;
  
  switch (alarm.repeat) {
    case 'once':
      return isSameDay(alarm.targetTime, today);
    
    case 'daily':
      return true;
    
    case 'weekly':
      return alarm.repeatDays?.includes(dayOfWeek) ?? false;
    
    case 'weekdays':
      return dayOfWeek >= 1 && dayOfWeek <= 5;
    
    case 'weekends':
      return dayOfWeek === 0 || dayOfWeek === 6;
    
    case 'custom':
      return alarm.repeatDays?.includes(dayOfWeek) ?? false;
    
    default:
      return false;
  }
}

/**
 * 다음 알람까지 남은 시간 계산 (분)
 */
export function getMinutesUntil(targetTime: Date): number {
  const now = new Date();
  const diff = targetTime.getTime() - now.getTime();
  return Math.floor(diff / 60000);
}

/**
 * 현재 알람 상태 확인
 */
export function getAlarmStatus(alarm: Alarm): 'upcoming' | 'prepare' | 'leave' | 'late' | 'completed' {
  const now = new Date();
  
  if (alarm.isCompleted) return 'completed';
  
  if (isBefore(now, alarm.startPrepareTime)) {
    return 'upcoming';
  } else if (isBefore(now, alarm.startLeaveTime)) {
    return 'prepare';
  } else if (isBefore(now, alarm.targetTime)) {
    return 'leave';
  } else {
    return 'late';
  }
}

/**
 * 상태에 따른 메시지 반환
 */
export function getStatusMessage(alarm: Alarm): string {
  const status = getAlarmStatus(alarm);
  const minutesUntil = getMinutesUntil(alarm.startPrepareTime);
  
  // 시간 포맷 함수
  const formatTime = (date: Date): string => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };
  
  switch (status) {
    case 'upcoming':
      const prepareTime = formatTime(alarm.startPrepareTime);
      if (minutesUntil > 60) {
        return `${Math.floor(minutesUntil / 60)}시간 ${minutesUntil % 60}분 후 준비 시작 (${prepareTime})`;
      }
      return `${minutesUntil}분 후 준비 시작 (${prepareTime})`;
    
    case 'prepare':
      return '🔔 지금 준비를 시작하세요!';
    
    case 'leave':
      return '🚪 지금 출발하세요!';
    
    case 'late':
      return '⏰ 목표 시간이 지났습니다';
    
    case 'completed':
      return '✅ 완료됨';
    
    default:
      return '';
  }
}

