import { LocalNotifications, ScheduleOptions } from '@capacitor/local-notifications';
import { Alarm } from '../types/alarm.types';

/**
 * Capacitor 네이티브 알림 서비스
 * 백그라운드에서 작동하는 알람 관리
 */
export class NotificationService {
  /**
   * 알림 서비스 초기화
   */
  static async initialize(): Promise<boolean> {
    try {
      // 알림 권한 요청
      const permission = await LocalNotifications.requestPermissions();
      
      if (permission.display === 'granted') {
        // 알림 채널 생성 (Android)
        await LocalNotifications.createChannel({
          id: 'alarm-channel',
          name: 'Alarm Notifications',
          description: 'ReadyGo 알람 알림',
          importance: 5,
          visibility: 1,
          sound: 'alarm.wav',
          vibration: true,
        });
        
        // 알림 클릭 리스너
        await LocalNotifications.addListener('localNotificationActionPerformed', (notification) => {
          console.log('Notification clicked:', notification);
          // TODO: 해당 알람 상세 화면으로 이동
        });
        
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Failed to initialize notifications:', error);
      return false;
    }
  }
  
  /**
   * 알람 예약
   */
  static async scheduleAlarm(alarm: Alarm): Promise<void> {
    try {
      const notifications: any[] = [];
      
      // 고유 ID 생성 (문자열 ID를 숫자로 변환)
      const baseId = this.stringToNumericId(alarm.id);
      
      // 준비 시작 알림
      if (alarm.preparationTime > 0 || alarm.travelTime > 0) {
        notifications.push({
          title: "⏰ 준비 시작!",
          body: `${alarm.title} - 지금 준비를 시작하세요!`,
          id: baseId + 1,
          schedule: {
            at: alarm.startPrepareTime,
            allowWhileIdle: true
          },
          sound: 'alarm_prepare.wav',
          actionTypeId: "",
          extra: {
            alarmId: alarm.id,
            type: 'prepare'
          },
          smallIcon: 'ic_stat_alarm',
          iconColor: '#667eea',
          ongoing: false,
        });
      }
      
      // 출발 알림
      if (alarm.travelTime > 0) {
        notifications.push({
          title: "🚪 지금 출발!",
          body: `${alarm.title} - 지금 출발하세요!`,
          id: baseId + 2,
          schedule: {
            at: alarm.startLeaveTime,
            allowWhileIdle: true
          },
          sound: 'alarm_leave.wav',
          actionTypeId: "",
          extra: {
            alarmId: alarm.id,
            type: 'leave'
          },
          smallIcon: 'ic_stat_alarm',
          iconColor: '#667eea',
          ongoing: false,
        });
      }
      
      // 도착 확인 알림
      notifications.push({
        title: "🎯 도착 시간!",
        body: `${alarm.title} - 도착하셨나요?`,
        id: baseId + 3,
        schedule: {
          at: alarm.targetTime,
          allowWhileIdle: true
        },
        sound: 'alarm_arrive.wav',
        actionTypeId: "",
        extra: {
          alarmId: alarm.id,
          type: 'arrive'
        },
        smallIcon: 'ic_stat_alarm',
        iconColor: '#667eea',
        ongoing: false,
      });
      
      // 알림 예약
      if (notifications.length > 0) {
        await LocalNotifications.schedule({
          notifications
        });
        
        console.log(`Scheduled ${notifications.length} notifications for alarm: ${alarm.title}`);
      }
    } catch (error) {
      console.error('Failed to schedule alarm:', error);
      throw error;
    }
  }
  
  /**
   * 알람 취소
   */
  static async cancelAlarm(alarmId: string): Promise<void> {
    try {
      const baseId = this.stringToNumericId(alarmId);
      
      await LocalNotifications.cancel({
        notifications: [
          { id: baseId + 1 },
          { id: baseId + 2 },
          { id: baseId + 3 },
        ]
      });
      
      console.log(`Cancelled notifications for alarm: ${alarmId}`);
    } catch (error) {
      console.error('Failed to cancel alarm:', error);
    }
  }
  
  /**
   * 모든 알람 취소
   */
  static async cancelAllAlarms(): Promise<void> {
    try {
      // Capacitor 6.x에서는 getPending()으로 모든 알림 가져온 후 하나씩 취소
      const pending = await LocalNotifications.getPending();
      if (pending.notifications.length > 0) {
        await LocalNotifications.cancel({ 
          notifications: pending.notifications.map(n => ({ id: n.id }))
        });
      }
      console.log('Cancelled all notifications');
    } catch (error) {
      console.error('Failed to cancel all alarms:', error);
    }
  }
  
  /**
   * 예약된 알림 목록 조회
   */
  static async getPendingNotifications(): Promise<any[]> {
    try {
      const result = await LocalNotifications.getPending();
      return result.notifications;
    } catch (error) {
      console.error('Failed to get pending notifications:', error);
      return [];
    }
  }
  
  /**
   * 테스트 알림 발송
   */
  static async sendTestNotification(): Promise<void> {
    try {
      const now = new Date();
      const testTime = new Date(now.getTime() + 5000); // 5초 후
      
      await LocalNotifications.schedule({
        notifications: [{
          title: "🔔 테스트 알림",
          body: "알림이 정상적으로 작동합니다!",
          id: 999999,
          schedule: {
            at: testTime,
            allowWhileIdle: true
          },
          sound: 'alarm.wav',
          smallIcon: 'ic_stat_alarm',
          iconColor: '#667eea',
        }]
      });
      
      console.log('Test notification scheduled for 5 seconds later');
    } catch (error) {
      console.error('Failed to send test notification:', error);
    }
  }
  
  /**
   * 문자열 ID를 숫자 ID로 변환
   * (Local Notifications는 숫자 ID 필요)
   */
  private static stringToNumericId(str: string): number {
    let hash = 0;
    for (let i = 0; i < Math.min(str.length, 8); i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    // 양수로 변환하고 안전한 범위로 제한
    return Math.abs(hash) % 2000000000;
  }
}

