import { useEffect, useState, useRef } from 'react';
import { useAlarms } from './useAlarms';
import { sendNotification, requestNotificationPermission } from '../utils/notificationHelper';
import { getAlarmStatus } from '../utils/timeCalculator';

export function useNotification() {
  const { activeAlarms } = useAlarms();
  const [permission, setPermission] = useState<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  );
  
  // 이미 발송된 알림 추적 (중복 방지)
  const sentNotificationsRef = useRef<Set<string>>(new Set());
  
  // 권한 요청
  const requestPermission = async () => {
    const granted = await requestNotificationPermission();
    setPermission(granted ? 'granted' : 'denied');
    return granted;
  };
  
  // 알람 체크 (10초마다 - 더 정확한 타이밍)
  useEffect(() => {
    if (permission !== 'granted') return;
    
    const checkAlarms = () => {
      const now = new Date();
      
      activeAlarms.forEach(alarm => {
        const status = getAlarmStatus(alarm);
        
        // 준비 시작 시간
        if (status === 'prepare') {
          const diff = now.getTime() - alarm.startPrepareTime.getTime();
          const notificationId = `${alarm.id}-prepare`;
          
          // 1분 이내에 도달했고, 아직 발송하지 않았으면 알림
          if (diff >= 0 && diff < 60000 && !sentNotificationsRef.current.has(notificationId)) {
            sendNotification({
              id: notificationId,
              alarmId: alarm.id,
              type: 'prepare',
              scheduledTime: alarm.startPrepareTime,
              title: '⏰ 준비 시작!',
              body: `${alarm.title} - 지금 준비를 시작하세요!`,
              requireInteraction: true,
              isSent: true
            });
            sentNotificationsRef.current.add(notificationId);
            console.log(`✅ 준비 알림 발송: ${alarm.title}`);
          }
        }
        
        // 출발 시간
        if (status === 'leave') {
          const diff = now.getTime() - alarm.startLeaveTime.getTime();
          const notificationId = `${alarm.id}-leave`;
          
          // 1분 이내에 도달했고, 아직 발송하지 않았으면 알림
          if (diff >= 0 && diff < 60000 && !sentNotificationsRef.current.has(notificationId)) {
            sendNotification({
              id: notificationId,
              alarmId: alarm.id,
              type: 'leave',
              scheduledTime: alarm.startLeaveTime,
              title: '🚪 지금 출발!',
              body: `${alarm.title} - 지금 출발하세요!`,
              requireInteraction: true,
              isSent: true
            });
            sentNotificationsRef.current.add(notificationId);
            console.log(`✅ 출발 알림 발송: ${alarm.title}`);
          }
        }
        
        // 도착 시간 체크 (새로 추가!)
        const arrivalDiff = now.getTime() - alarm.targetTime.getTime();
        const arrivalNotificationId = `${alarm.id}-arrive`;
        
        // 도착 시간 1분 이내이고, 아직 발송하지 않았으면 알림
        if (arrivalDiff >= 0 && arrivalDiff < 60000 && !sentNotificationsRef.current.has(arrivalNotificationId)) {
          sendNotification({
            id: arrivalNotificationId,
            alarmId: alarm.id,
            type: 'arrive',
            scheduledTime: alarm.targetTime,
            title: '🎯 도착 시간!',
            body: `${alarm.title} - 도착하셨나요?`,
            requireInteraction: true,
            isSent: true
          });
          sentNotificationsRef.current.add(arrivalNotificationId);
          console.log(`✅ 도착 알림 발송: ${alarm.title}`);
        }
      });
    };
    
    // 초기 체크
    checkAlarms();
    
    // 10초마다 체크 (더 정확한 타이밍)
    const interval = setInterval(checkAlarms, 10000);
    
    return () => clearInterval(interval);
  }, [activeAlarms, permission]);
  
  // 알람 목록이 변경되면 발송 기록 정리
  useEffect(() => {
    const currentAlarmIds = new Set(activeAlarms.map(a => a.id));
    const sentIds = Array.from(sentNotificationsRef.current);
    
    // 삭제되거나 비활성화된 알람의 알림 기록 제거
    sentIds.forEach(sentId => {
      const alarmId = sentId.split('-')[0];
      if (!currentAlarmIds.has(alarmId)) {
        sentNotificationsRef.current.delete(sentId);
      }
    });
  }, [activeAlarms]);
  
  return {
    permission,
    requestPermission
  };
}

