import React from 'react';
import { AlarmCategory } from '../../types/alarm.types';

interface Template {
  emoji: string;
  title: string;
  category: AlarmCategory;
  preparationTime: number;
  travelTime: number;
}

interface QuickTemplatesProps {
  onSelect: (template: Template) => void;
}

const templates: Template[] = [
  { emoji: '🏫', title: '학교 가기', category: 'school', preparationTime: 45, travelTime: 30 },
  { emoji: '📚', title: '학원 가기', category: 'school', preparationTime: 30, travelTime: 20 },
  { emoji: '💼', title: '출근하기', category: 'work', preparationTime: 60, travelTime: 40 },
  { emoji: '👥', title: '회의 참석', category: 'meeting', preparationTime: 15, travelTime: 10 },
  { emoji: '📅', title: '약속', category: 'appointment', preparationTime: 30, travelTime: 30 },
  { emoji: '🏃', title: '운동하기', category: 'exercise', preparationTime: 20, travelTime: 15 },
  { emoji: '🎓', title: '수업 듣기', category: 'school', preparationTime: 30, travelTime: 20 },
  { emoji: '🏥', title: '병원 가기', category: 'appointment', preparationTime: 20, travelTime: 30 },
];

export function QuickTemplates({ onSelect }: QuickTemplatesProps) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm font-semibold text-gray-700">빠른 선택</span>
        <span className="text-xs text-gray-500">클릭하면 자동으로 입력됩니다</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {templates.map((template, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onSelect(template)}
            className="flex items-center gap-2 px-3 py-2 bg-white border-2 border-gray-200 rounded-lg hover:border-purple-400 hover:bg-purple-50 transition-all text-left"
          >
            <span className="text-2xl">{template.emoji}</span>
            <span className="text-sm font-medium text-gray-700 truncate">{template.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

