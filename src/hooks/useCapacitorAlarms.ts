import { useCallback, useMemo, useEffect } from 'react';
import { useAlarmContext } from '../contexts/AlarmContext';
import { Alarm } from '../types/alarm.types';
import { generateId } from '../utils/idGenerator';
import { calculateAlarmTimes, shouldTriggerToday } from '../utils/timeCalculator';
import { saveHistory } from '../utils/capacitorStorageHelper';
import { NotificationService } from '../services/NotificationService';

/**
 * Capacitor 네이티브 알람을 위한 Hook
 * 웹 버전의 useAlarms와 호환
 */
export function useCapacitorAlarms() {
  const { state, dispatch } = useAlarmContext();
  
  const addAlarm = useCallback(async (alarmData: Omit<Alarm, 'id' | 'createdAt' | 'updatedAt' | 'startPrepareTime' | 'startLeaveTime'>) => {
    // 시간 계산
    const { startPrepare, startLeave } = calculateAlarmTimes(
      alarmData.targetTime,
      alarmData.preparationTime,
      alarmData.travelTime,
      alarmData.bufferTime
    );
    
    const newAlarm: Alarm = {
      ...alarmData,
      id: generateId(),
      startPrepareTime: startPrepare,
      startLeaveTime: startLeave,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    // Context 업데이트
    dispatch({ type: 'ADD_ALARM', payload: newAlarm });
    
    // 네이티브 알람 예약
    if (newAlarm.isActive) {
      await NotificationService.scheduleAlarm(newAlarm);
    }
    
    return newAlarm;
  }, [dispatch]);
  
  const updateAlarm = useCallback(async (alarm: Alarm) => {
    // 시간 재계산
    const { startPrepare, startLeave } = calculateAlarmTimes(
      alarm.targetTime,
      alarm.preparationTime,
      alarm.travelTime,
      alarm.bufferTime
    );
    
    const updatedAlarm: Alarm = {
      ...alarm,
      startPrepareTime: startPrepare,
      startLeaveTime: startLeave,
      updatedAt: new Date()
    };
    
    // Context 업데이트
    dispatch({ type: 'UPDATE_ALARM', payload: updatedAlarm });
    
    // 기존 알람 취소
    await NotificationService.cancelAlarm(alarm.id);
    
    // 새 알람 예약
    if (updatedAlarm.isActive) {
      await NotificationService.scheduleAlarm(updatedAlarm);
    }
  }, [dispatch]);
  
  const deleteAlarm = useCallback(async (id: string) => {
    // 네이티브 알람 취소
    await NotificationService.cancelAlarm(id);
    
    // Context 업데이트
    dispatch({ type: 'DELETE_ALARM', payload: id });
  }, [dispatch]);
  
  const toggleAlarm = useCallback(async (id: string) => {
    const alarm = state.alarms.find(a => a.id === id);
    if (!alarm) return;
    
    if (alarm.isActive) {
      // 비활성화 - 알람 취소
      await NotificationService.cancelAlarm(id);
    } else {
      // 활성화 - 알람 예약
      await NotificationService.scheduleAlarm(alarm);
    }
    
    dispatch({ type: 'TOGGLE_ALARM', payload: id });
  }, [dispatch, state.alarms]);
  
  const completeAlarm = useCallback(async (id: string, success: boolean = true) => {
    dispatch({ type: 'COMPLETE_ALARM', payload: id });
    await saveHistory(id, success);
  }, [dispatch]);
  
  // 오늘의 알람 필터링
  const todayAlarms = useMemo(() => {
    return state.alarms.filter(alarm => shouldTriggerToday(alarm));
  }, [state.alarms]);
  
  // 활성 알람만
  const activeAlarms = useMemo(() => {
    return state.alarms.filter(alarm => alarm.isActive && !alarm.isCompleted);
  }, [state.alarms]);
  
  // 다음 알람 (가장 가까운 미래의 알람)
  const nextAlarm = useMemo(() => {
    const now = new Date();
    return activeAlarms
      .filter(alarm => alarm.startPrepareTime > now)
      .sort((a, b) => a.startPrepareTime.getTime() - b.startPrepareTime.getTime())[0];
  }, [activeAlarms]);
  
  // 앱 시작 시 모든 활성 알람 재등록
  useEffect(() => {
    const restoreAlarms = async () => {
      for (const alarm of state.alarms) {
        if (alarm.isActive && !alarm.isCompleted) {
          const now = new Date();
          // 아직 지나지 않은 알람만 재등록
          if (alarm.targetTime > now) {
            await NotificationService.scheduleAlarm(alarm);
          }
        }
      }
    };
    
    if (!state.loading && state.alarms.length > 0) {
      restoreAlarms();
    }
  }, [state.loading]); // 초기 로드 시에만 실행
  
  return {
    alarms: state.alarms,
    todayAlarms,
    activeAlarms,
    nextAlarm,
    loading: state.loading,
    error: state.error,
    addAlarm,
    updateAlarm,
    deleteAlarm,
    toggleAlarm,
    completeAlarm
  };
}

