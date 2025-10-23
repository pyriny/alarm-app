import { NotificationConfig } from '../types/alarm.types';
import { playAlarmSound } from './soundHelper';

/**
 * 알림 권한 요청
 */
export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) {
    console.error('This browser does not support notifications');
    return false;
  }
  
  if (Notification.permission === 'granted') {
    return true;
  }
  
  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  
  return false;
}

/**
 * 알림 발송 (소리 + 브라우저 알림)
 */
export function sendNotification(config: NotificationConfig): void {
  // 알람 소리 재생
  playAlarmSound(3);
  
  // 브라우저 알림
  if (Notification.permission !== 'granted') {
    // 알림 권한이 없어도 소리는 재생되고 alert 표시
    showAlarmAlert(config);
    return;
  }
  
  try {
    const notification = new Notification(config.title, {
      body: config.body,
      icon: config.icon || '/logo192.png',
      badge: '/logo192.png',
      tag: config.id,
      requireInteraction: config.requireInteraction,
      vibrate: [200, 100, 200, 100, 200],
      data: {
        alarmId: config.alarmId,
        type: config.type
      }
    });
    
    notification.onclick = (event) => {
      event.preventDefault();
      window.focus();
      notification.close();
    };
  } catch (error) {
    console.error('Failed to send notification:', error);
    // 알림 실패 시 alert로 대체
    showAlarmAlert(config);
  }
}

/**
 * 알람 팝업 표시 (fallback)
 */
function showAlarmAlert(config: NotificationConfig): void {
  // 모달 스타일 팝업 생성
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    padding: 32px;
    border-radius: 16px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    z-index: 10000;
    max-width: 400px;
    text-align: center;
    animation: slideUp 0.3s ease-out;
  `;
  
  modal.innerHTML = `
    <div style="font-size: 48px; margin-bottom: 16px;">⏰</div>
    <h2 style="font-size: 24px; font-weight: bold; color: #1f2937; margin-bottom: 12px;">${config.title}</h2>
    <p style="font-size: 16px; color: #4b5563; margin-bottom: 24px;">${config.body}</p>
    <button id="alarm-dismiss" style="
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 12px 32px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.2s;
    ">확인</button>
  `;
  
  // 배경 오버레이
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 9999;
    animation: fadeIn 0.3s ease-in-out;
  `;
  
  document.body.appendChild(overlay);
  document.body.appendChild(modal);
  
  // 닫기 버튼
  const dismissBtn = document.getElementById('alarm-dismiss');
  const closeModal = () => {
    document.body.removeChild(modal);
    document.body.removeChild(overlay);
  };
  
  dismissBtn?.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);
}

/**
 * 테스트 알림 발송
 */
export function sendTestNotification(): void {
  sendNotification({
    id: 'test',
    alarmId: 'test',
    type: 'prepare',
    scheduledTime: new Date(),
    title: '🔔 알림 테스트',
    body: '알림이 정상적으로 작동합니다!',
    requireInteraction: false,
    isSent: true
  });
}

