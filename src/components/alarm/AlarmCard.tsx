import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Alarm } from '../../types/alarm.types';
import { getAlarmStatus, getStatusMessage } from '../../utils/timeCalculator';
import { Card } from '../common/Card';

interface AlarmCardProps {
  alarm: Alarm;
  onClick?: () => void;
  onToggle?: () => void;
  onDelete?: () => void;
}

const categoryEmojis: Record<string, string> = {
  school: '🏫',
  work: '💼',
  appointment: '📅',
  exercise: '🏃',
  meeting: '👥',
  other: '📌'
};

const priorityColors: Record<string, string> = {
  low: 'bg-gray-100 text-gray-600',
  medium: 'bg-blue-100 text-blue-600',
  high: 'bg-orange-100 text-orange-600',
  urgent: 'bg-red-100 text-red-600'
};

export function AlarmCard({ alarm, onClick, onToggle, onDelete }: AlarmCardProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // 1분마다 현재 시간 업데이트 (실시간 카운트다운)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // 60초마다 업데이트
    
    return () => clearInterval(timer);
  }, []);
  
  const status = getAlarmStatus(alarm);
  const statusMessage = getStatusMessage(alarm);
  const emoji = categoryEmojis[alarm.category] || '📌';
  
  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggle?.();
  };
  
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('이 알람을 삭제하시겠습니까?')) {
      onDelete?.();
    }
  };
  
  return (
    <Card onClick={onClick} hoverable className="fade-in">
      <div className="flex items-start gap-4">
        {/* 이모지 및 상태 */}
        <div className="flex flex-col items-center gap-2">
          <div className="text-4xl">{emoji}</div>
          <div className={`badge badge-${status}`}>
            {status === 'upcoming' && '대기중'}
            {status === 'prepare' && '준비'}
            {status === 'leave' && '출발'}
            {status === 'late' && '지각'}
            {status === 'completed' && '완료'}
          </div>
        </div>
        
        {/* 알람 정보 */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-lg font-bold text-gray-800 truncate">{alarm.title}</h3>
            <span className={`badge ${priorityColors[alarm.priority]} text-xs`}>
              {alarm.priority === 'low' && '낮음'}
              {alarm.priority === 'medium' && '보통'}
              {alarm.priority === 'high' && '높음'}
              {alarm.priority === 'urgent' && '긴급'}
            </span>
          </div>
          
          <div className="space-y-1 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="font-semibold">🎯 도착:</span>
              <span>{format(alarm.targetTime, 'HH:mm')}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="font-semibold">⏰ 준비:</span>
              <span>{format(alarm.startPrepareTime, 'HH:mm')}</span>
              <span className="text-gray-400">({alarm.preparationTime}분)</span>
            </div>
            
            {alarm.travelTime > 0 && (
              <div className="flex items-center gap-2">
                <span className="font-semibold">🚗 이동:</span>
                <span>{alarm.travelTime}분</span>
              </div>
            )}
            
            {alarm.location && (
              <div className="flex items-center gap-2">
                <span className="font-semibold">📍 위치:</span>
                <span className="truncate">{alarm.location.name}</span>
              </div>
            )}
          </div>
          
          {/* 상태 메시지 */}
          <div className="mt-3 text-sm font-semibold" style={{
            color: status === 'prepare' || status === 'leave' ? '#f59e0b' :
                   status === 'late' ? '#ef4444' :
                   status === 'completed' ? '#10b981' : '#6b7280'
          }}>
            {statusMessage}
          </div>
        </div>
        
        {/* 액션 버튼 */}
        <div className="flex flex-col gap-2">
          <button
            onClick={handleToggle}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
              alarm.isActive
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {alarm.isActive ? 'ON' : 'OFF'}
          </button>
          
          <button
            onClick={handleDelete}
            className="px-3 py-1 rounded-lg text-sm font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-all"
          >
            삭제
          </button>
        </div>
      </div>
    </Card>
  );
}

