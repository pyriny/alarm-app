import { useEffect, useState } from 'react';
import { useAlarms } from './useAlarms';
import { sendNotification, requestNotificationPermission } from '../utils/notificationHelper';
import { getAlarmStatus } from '../utils/timeCalculator';

export function useNotification() {
  const { activeAlarms } = useAlarms();
  const [permission, setPermission] = useState<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  );
  
  // 권한 요청
  const requestPermission = async () => {
    const granted = await requestNotificationPermission();
    setPermission(granted ? 'granted' : 'denied');
    return granted;
  };
  
  // 알람 체크 (1분마다)
  useEffect(() => {
    if (permission !== 'granted') return;
    
    const checkAlarms = () => {
      const now = new Date();
      
      activeAlarms.forEach(alarm => {
        const status = getAlarmStatus(alarm);
        
        // 준비 시작 시간
        if (status === 'prepare') {
          const diff = now.getTime() - alarm.startPrepareTime.getTime();
          // 1분 이내에 도달했으면 알림
          if (diff >= 0 && diff < 60000) {
            sendNotification({
              id: `${alarm.id}-prepare`,
              alarmId: alarm.id,
              type: 'prepare',
              scheduledTime: alarm.startPrepareTime,
              title: '⏰ 준비 시작!',
              body: `${alarm.title} - 지금 준비를 시작하세요!`,
              requireInteraction: true,
              isSent: true
            });
          }
        }
        
        // 출발 시간
        if (status === 'leave') {
          const diff = now.getTime() - alarm.startLeaveTime.getTime();
          // 1분 이내에 도달했으면 알림
          if (diff >= 0 && diff < 60000) {
            sendNotification({
              id: `${alarm.id}-leave`,
              alarmId: alarm.id,
              type: 'leave',
              scheduledTime: alarm.startLeaveTime,
              title: '🚪 지금 출발!',
              body: `${alarm.title} - 지금 출발하세요!`,
              requireInteraction: true,
              isSent: true
            });
          }
        }
      });
    };
    
    // 초기 체크
    checkAlarms();
    
    // 1분마다 체크
    const interval = setInterval(checkAlarms, 60000);
    
    return () => clearInterval(interval);
  }, [activeAlarms, permission]);
  
  return {
    permission,
    requestPermission
  };
}

