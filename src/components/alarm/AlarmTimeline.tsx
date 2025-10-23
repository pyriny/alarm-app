import React from 'react';
import { format, isToday, isTomorrow, isThisWeek, startOfDay, differenceInDays } from 'date-fns';
import { Alarm } from '../../types/alarm.types';
import { AlarmCard } from './AlarmCard';

interface AlarmTimelineProps {
  alarms: Alarm[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit?: (alarm: Alarm) => void;
}

interface GroupedAlarms {
  [key: string]: {
    date: Date;
    label: string;
    alarms: Alarm[];
  };
}

export function AlarmTimeline({ alarms, onToggle, onDelete, onEdit }: AlarmTimelineProps) {
  // 알람을 날짜별로 그룹화
  const groupedAlarms: GroupedAlarms = alarms.reduce((groups, alarm) => {
    const dateKey = format(startOfDay(alarm.targetTime), 'yyyy-MM-dd');
    
    if (!groups[dateKey]) {
      groups[dateKey] = {
        date: startOfDay(alarm.targetTime),
        label: getDateLabel(alarm.targetTime),
        alarms: []
      };
    }
    
    groups[dateKey].alarms.push(alarm);
    return groups;
  }, {} as GroupedAlarms);
  
  // 날짜순으로 정렬
  const sortedGroups = Object.values(groupedAlarms).sort(
    (a, b) => a.date.getTime() - b.date.getTime()
  );
  
  if (sortedGroups.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">📭</div>
        <p className="text-gray-500 text-lg">등록된 알람이 없습니다</p>
        <p className="text-gray-400 text-sm mt-2">알람을 추가해서 일정을 관리해보세요!</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {sortedGroups.map((group, groupIndex) => {
        const isFirstGroup = groupIndex === 0;
        const isPast = group.date < startOfDay(new Date());
        
        return (
          <div key={format(group.date, 'yyyy-MM-dd')} className="relative">
            {/* 타임라인 연결선 */}
            {!isFirstGroup && (
              <div className="absolute left-6 -top-6 w-0.5 h-6 bg-gradient-to-b from-gray-300 to-transparent" />
            )}
            
            {/* 날짜 헤더 */}
            <div className="flex items-center gap-4 mb-4">
              {/* 타임라인 점 */}
              <div className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                isPast 
                  ? 'bg-gray-400' 
                  : isToday(group.date)
                    ? 'bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg ring-4 ring-green-100'
                    : 'bg-gradient-to-br from-blue-400 to-indigo-500 shadow-lg'
              }`}>
                {format(group.date, 'd')}
              </div>
              
              {/* 날짜 정보 */}
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className={`text-xl font-black ${
                    isPast ? 'text-gray-400' : 'text-gray-800'
                  }`}>
                    {group.label}
                  </h3>
                  
                  {isToday(group.date) && (
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                      오늘
                    </span>
                  )}
                  
                  {isTomorrow(group.date) && (
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                      내일
                    </span>
                  )}
                </div>
                
                <div className="text-sm text-gray-500 font-medium mt-1">
                  {format(group.date, 'yyyy년 M월 d일')}
                  {' · '}
                  <span className="text-purple-600 font-semibold">
                    {group.alarms.length}개 일정
                  </span>
                </div>
              </div>
              
              {/* 진행 상태 */}
              <div className="flex-shrink-0">
                {isPast ? (
                  <div className="text-gray-400 text-sm font-medium">지남</div>
                ) : (
                  <div className="text-blue-600 text-sm font-bold">
                    {differenceInDays(group.date, new Date()) === 0 
                      ? '진행 중' 
                      : `D-${differenceInDays(group.date, new Date())}`}
                  </div>
                )}
              </div>
            </div>
            
            {/* 알람 리스트 */}
            <div className="ml-16 space-y-3">
              {group.alarms
                .sort((a, b) => a.targetTime.getTime() - b.targetTime.getTime())
                .map((alarm, index) => (
                  <div key={alarm.id} className="relative">
                    {/* 시간 타임라인 */}
                    <div className="absolute -left-12 top-0 bottom-0 flex flex-col items-center">
                      {/* 시간 표시 */}
                      <div className="sticky top-24 bg-white rounded-lg shadow-sm border-2 border-gray-200 px-2 py-1 mb-2">
                        <div className="text-xs font-bold text-gray-700">
                          {format(alarm.targetTime, 'HH:mm')}
                        </div>
                      </div>
                      
                      {/* 연결선 */}
                      {index < group.alarms.length - 1 && (
                        <div className="flex-1 w-0.5 bg-gray-200" />
                      )}
                    </div>
                    
                    {/* 알람 카드 */}
                    <AlarmCard
                      alarm={alarm}
                      onClick={() => onEdit?.(alarm)}
                      onToggle={() => onToggle(alarm.id)}
                      onDelete={() => onDelete(alarm.id)}
                    />
                  </div>
                ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// 날짜 레이블 생성
function getDateLabel(date: Date): string {
  const weekdays = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  
  if (isToday(date)) {
    return '오늘';
  } else if (isTomorrow(date)) {
    return '내일';
  } else if (isThisWeek(date)) {
    return weekdays[date.getDay()];
  } else {
    return format(date, 'M월 d일');
  }
}

