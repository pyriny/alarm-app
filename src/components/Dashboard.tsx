import React from 'react';
import { useAlarms } from '../hooks/useAlarms';
import { format } from 'date-fns';
import { getMinutesUntil } from '../utils/timeCalculator';

export function Dashboard() {
  const { nextAlarm, activeAlarms, todayAlarms } = useAlarms();
  
  const stats = {
    total: activeAlarms.length,
    today: todayAlarms.length,
    completed: activeAlarms.filter(a => a.isCompleted).length
  };
  
  // 다음 알람까지 남은 시간
  const minutesUntil = nextAlarm ? getMinutesUntil(nextAlarm.startPrepareTime) : 0;
  
  // 긴급도에 따른 메시지
  const getUrgencyMessage = () => {
    if (!nextAlarm) return null;
    if (minutesUntil < 0) return '🔥 지금 준비하세요!';
    if (minutesUntil < 10) return '⚡ 곧 준비 시작!';
    if (minutesUntil < 30) return '⏰ 준비 임박';
    return '✅ 여유 있음';
  };
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {/* 활성 알람 */}
      <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 text-white rounded-2xl p-6 shadow-2xl border-2 border-purple-400/30">
        <div className="text-5xl mb-4">📋</div>
        <div className="text-6xl font-black mb-3 text-white" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
          {stats.total}
        </div>
        <div className="text-white font-black text-xl mb-4" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
          활성 알람
        </div>
        {stats.total > 0 && (
          <div className="bg-purple-900/60 text-white text-base font-bold px-4 py-2 rounded-xl border-2 border-purple-300/40">
            오늘 {stats.today}개 예정
          </div>
        )}
      </div>
      
      {/* 다음 일정 */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-800 text-white rounded-2xl p-6 shadow-2xl border-2 border-blue-400/30">
        <div className="text-5xl mb-4">🎯</div>
        {nextAlarm ? (
          <>
            <div className="text-5xl font-black mb-3 text-white" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
              {format(nextAlarm.targetTime, 'HH:mm')}
            </div>
            <div className="text-white font-black text-xl mb-4 truncate" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
              {nextAlarm.title}
            </div>
            <div className="bg-blue-900/60 text-white text-base font-bold px-4 py-2 rounded-xl border-2 border-blue-300/40">
              {getUrgencyMessage()}
            </div>
          </>
        ) : (
          <>
            <div className="text-5xl font-black mb-3 text-white" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
              -
            </div>
            <div className="text-white font-black text-xl" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
              다음 일정 없음
            </div>
          </>
        )}
      </div>
      
      {/* 준비 시작까지 */}
      <div className="bg-gradient-to-br from-orange-600 via-orange-700 to-pink-800 text-white rounded-2xl p-6 shadow-2xl border-2 border-orange-400/30">
        <div className="text-5xl mb-4">⏱️</div>
        {nextAlarm && minutesUntil >= 0 ? (
          <>
            <div className="text-6xl font-black mb-3 text-white" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
              {minutesUntil < 60 
                ? `${minutesUntil}분` 
                : `${Math.floor(minutesUntil / 60)}시간`}
            </div>
            <div className="text-white font-black text-xl mb-4" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
              준비 시작까지
            </div>
            <div className="bg-orange-900/60 text-white text-base font-bold px-4 py-2 rounded-xl border-2 border-orange-300/40">
              {format(nextAlarm.startPrepareTime, 'HH:mm')}에 시작
            </div>
          </>
        ) : nextAlarm && minutesUntil < 0 ? (
          <>
            <div className="text-5xl font-black mb-3 text-white" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
              🔔
            </div>
            <div className="text-white font-black text-xl mb-4" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
              준비 중!
            </div>
            <div className="bg-orange-900/60 text-white text-base font-bold px-4 py-2 rounded-xl border-2 border-orange-300/40">
              지금 준비하세요
            </div>
          </>
        ) : (
          <>
            <div className="text-5xl font-black mb-3 text-white" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
              😌
            </div>
            <div className="text-white font-black text-xl mb-4" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
              여유로운 시간
            </div>
            <div className="bg-orange-900/60 text-white text-base font-bold px-4 py-2 rounded-xl border-2 border-orange-300/40">
              예정된 알람 없음
            </div>
          </>
        )}
      </div>
    </div>
  );
}

