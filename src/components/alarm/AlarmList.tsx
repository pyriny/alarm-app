import React from 'react';
import { Alarm } from '../../types/alarm.types';
import { AlarmCard } from './AlarmCard';

interface AlarmListProps {
  alarms: Alarm[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit?: (alarm: Alarm) => void;
  emptyMessage?: string;
}

export function AlarmList({ alarms, onToggle, onDelete, onEdit, emptyMessage }: AlarmListProps) {
  if (alarms.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">📭</div>
        <p className="text-gray-500 text-lg">
          {emptyMessage || '등록된 알람이 없습니다'}
        </p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      {alarms.map((alarm) => (
        <AlarmCard
          key={alarm.id}
          alarm={alarm}
          onClick={() => onEdit?.(alarm)}
          onToggle={() => onToggle(alarm.id)}
          onDelete={() => onDelete(alarm.id)}
        />
      ))}
    </div>
  );
}

