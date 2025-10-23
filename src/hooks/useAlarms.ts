import { useCallback, useMemo } from 'react';
import { useAlarmContext } from '../contexts/AlarmContext';
import { Alarm } from '../types/alarm.types';
import { generateId } from '../utils/idGenerator';
import { calculateAlarmTimes, shouldTriggerToday } from '../utils/timeCalculator';
import { saveHistory } from '../utils/storageHelper';

export function useAlarms() {
  const { state, dispatch } = useAlarmContext();
  
  const addAlarm = useCallback((alarmData: Omit<Alarm, 'id' | 'createdAt' | 'updatedAt' | 'startPrepareTime' | 'startLeaveTime'>) => {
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
    
    dispatch({ type: 'ADD_ALARM', payload: newAlarm });
    return newAlarm;
  }, [dispatch]);
  
  const updateAlarm = useCallback((alarm: Alarm) => {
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
    
    dispatch({ type: 'UPDATE_ALARM', payload: updatedAlarm });
  }, [dispatch]);
  
  const deleteAlarm = useCallback((id: string) => {
    dispatch({ type: 'DELETE_ALARM', payload: id });
  }, [dispatch]);
  
  const toggleAlarm = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE_ALARM', payload: id });
  }, [dispatch]);
  
  const completeAlarm = useCallback((id: string, success: boolean = true) => {
    dispatch({ type: 'COMPLETE_ALARM', payload: id });
    saveHistory(id, success);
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

