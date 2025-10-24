import React, { useState, useEffect } from 'react';
import { format, addMinutes } from 'date-fns';
import { Alarm, AlarmCategory, Priority, RepeatType } from '../../types/alarm.types';
import { Button } from '../common/Button';
import { QuickTemplates } from './QuickTemplates';

interface AlarmFormProps {
  initialData?: Partial<Alarm>;
  onSubmit: (data: Omit<Alarm, 'id' | 'createdAt' | 'updatedAt' | 'startPrepareTime' | 'startLeaveTime'>) => void;
  onCancel: () => void;
}

export function AlarmForm({ initialData, onSubmit, onCancel }: AlarmFormProps) {
  // 현재 시간 + 1시간을 기본값으로 설정
  const getDefaultTime = () => {
    const now = new Date();
    const defaultTime = addMinutes(now, 60);
    return format(defaultTime, "yyyy-MM-dd'T'HH:mm");
  };
  
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    targetTime: initialData?.targetTime ? format(initialData.targetTime, "yyyy-MM-dd'T'HH:mm") : getDefaultTime(),
    preparationTime: initialData?.preparationTime || 30,
    travelTime: initialData?.travelTime || 0,
    bufferTime: initialData?.bufferTime || 5,
    repeat: initialData?.repeat || 'once' as RepeatType,
    category: initialData?.category || 'other' as AlarmCategory,
    priority: initialData?.priority || 'medium' as Priority,
    locationName: initialData?.location?.name || '',
    isActive: initialData?.isActive ?? true,
    isCompleted: initialData?.isCompleted ?? false
  });
  
  // 수기 입력 모드
  const [useCustomPreparation, setUseCustomPreparation] = useState(false);
  const [useCustomTravel, setUseCustomTravel] = useState(false);
  const [useCustomBuffer, setUseCustomBuffer] = useState(false);
  
  // 최소 시간 설정 (현재 시간)
  const [minDateTime, setMinDateTime] = useState('');
  
  useEffect(() => {
    const now = new Date();
    setMinDateTime(format(now, "yyyy-MM-dd'T'HH:mm"));
  }, []);
  
  // 템플릿 선택 핸들러
  const handleTemplateSelect = (template: any) => {
    setFormData({
      ...formData,
      title: template.title,
      category: template.category,
      preparationTime: template.preparationTime,
      travelTime: template.travelTime,
    });
  };
  
  // 빠른 시간 설정 (X분 뒤)
  const setQuickTime = (minutes: number) => {
    const now = new Date();
    const targetTime = addMinutes(now, minutes);
    setFormData({
      ...formData,
      targetTime: format(targetTime, "yyyy-MM-dd'T'HH:mm")
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.targetTime) {
      alert('제목과 시간을 입력해주세요.');
      return;
    }
    
    // 현재 시간과 도착 시간의 차이 계산 (분 단위)
    const now = new Date();
    const targetTime = new Date(formData.targetTime);
    const availableMinutes = Math.floor((targetTime.getTime() - now.getTime()) / 60000);
    
    // 준비/이동/여유 시간의 합 계산
    const totalTime = formData.preparationTime + formData.travelTime + formData.bufferTime;
    
    // 조정된 시간 값
    let adjustedPreparation = formData.preparationTime;
    let adjustedTravel = formData.travelTime;
    let adjustedBuffer = formData.bufferTime;
    
    // 시간의 합이 가용 시간보다 크면 모두 0으로 설정
    if (totalTime > availableMinutes) {
      adjustedPreparation = 0;
      adjustedTravel = 0;
      adjustedBuffer = 0;
      alert(`⚠️ 준비 시간의 합(${totalTime}분)이 도착까지 남은 시간(${availableMinutes}분)보다 큽니다.\n준비/이동/여유 시간을 모두 0으로 설정합니다.`);
    }
    
    const alarmData: Omit<Alarm, 'id' | 'createdAt' | 'updatedAt' | 'startPrepareTime' | 'startLeaveTime'> = {
      title: formData.title,
      targetTime: targetTime,
      preparationTime: adjustedPreparation,
      travelTime: adjustedTravel,
      bufferTime: adjustedBuffer,
      repeat: formData.repeat,
      category: formData.category,
      priority: formData.priority,
      isActive: formData.isActive,
      isCompleted: formData.isCompleted,
      ...(formData.locationName && {
        location: { name: formData.locationName }
      })
    };
    
    onSubmit(alarmData);
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 빠른 템플릿 선택 */}
      <QuickTemplates onSelect={handleTemplateSelect} />
      
      {/* 제목 */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          알람 제목 *
        </label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="예: 학교 가기, 회의 참석"
          className="input"
          required
        />
      </div>
      
      {/* 목표 시간 */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          도착 시간 * 🎯
        </label>
        
        {/* 빠른 시간 선택 */}
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-gray-600">빠른 선택:</span>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            <button
              type="button"
              onClick={() => setQuickTime(5)}
              className="px-3 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 font-semibold rounded-lg transition-all text-sm"
            >
              5분 뒤
            </button>
            <button
              type="button"
              onClick={() => setQuickTime(10)}
              className="px-3 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 font-semibold rounded-lg transition-all text-sm"
            >
              10분
            </button>
            <button
              type="button"
              onClick={() => setQuickTime(15)}
              className="px-3 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 font-semibold rounded-lg transition-all text-sm"
            >
              15분
            </button>
            <button
              type="button"
              onClick={() => setQuickTime(30)}
              className="px-3 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 font-semibold rounded-lg transition-all text-sm"
            >
              30분
            </button>
            <button
              type="button"
              onClick={() => setQuickTime(60)}
              className="px-3 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 font-semibold rounded-lg transition-all text-sm"
            >
              1시간
            </button>
            <button
              type="button"
              onClick={() => setQuickTime(120)}
              className="px-3 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 font-semibold rounded-lg transition-all text-sm"
            >
              2시간
            </button>
          </div>
        </div>
        
        {/* 정확한 시간 선택 */}
        <div>
          <div className="text-xs font-medium text-gray-600 mb-2">
            또는 정확한 시간 선택:
          </div>
          <input
            type="datetime-local"
            value={formData.targetTime}
            min={minDateTime}
            onChange={(e) => setFormData({ ...formData, targetTime: e.target.value })}
            className="input"
            required
          />
        </div>
        
        <p className="text-xs text-gray-500 mt-2">
          💡 위 버튼을 클릭하면 현재 시간 기준으로 자동 계산됩니다
        </p>
      </div>
      
      {/* 시간 설정 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 준비 시간 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-gray-700">
              준비 시간 ⏰
            </label>
            <button
              type="button"
              onClick={() => setUseCustomPreparation(!useCustomPreparation)}
              className="text-xs text-purple-600 hover:text-purple-800 font-medium"
            >
              {useCustomPreparation ? '선택 모드' : '직접 입력'}
            </button>
          </div>
          
          {useCustomPreparation ? (
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={formData.preparationTime}
                onChange={(e) => setFormData({ ...formData, preparationTime: Math.max(0, Number(e.target.value)) })}
                className="input"
                min="0"
                step="5"
                placeholder="분"
              />
              <span className="text-gray-600 font-medium">분</span>
            </div>
          ) : (
            <select
              value={formData.preparationTime}
              onChange={(e) => setFormData({ ...formData, preparationTime: Number(e.target.value) })}
              className="input"
            >
              <option value={0}>없음</option>
              <option value={15}>15분</option>
              <option value={30}>30분</option>
              <option value={45}>45분</option>
              <option value={60}>1시간</option>
              <option value={90}>1시간 30분</option>
              <option value={120}>2시간</option>
            </select>
          )}
        </div>
        
        {/* 이동 시간 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-gray-700">
              이동 시간 🚗
            </label>
            <button
              type="button"
              onClick={() => setUseCustomTravel(!useCustomTravel)}
              className="text-xs text-purple-600 hover:text-purple-800 font-medium"
            >
              {useCustomTravel ? '선택 모드' : '직접 입력'}
            </button>
          </div>
          
          {useCustomTravel ? (
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={formData.travelTime}
                onChange={(e) => setFormData({ ...formData, travelTime: Math.max(0, Number(e.target.value)) })}
                className="input"
                min="0"
                step="5"
                placeholder="분"
              />
              <span className="text-gray-600 font-medium">분</span>
            </div>
          ) : (
            <select
              value={formData.travelTime}
              onChange={(e) => setFormData({ ...formData, travelTime: Number(e.target.value) })}
              className="input"
            >
              <option value={0}>없음</option>
              <option value={10}>10분</option>
              <option value={20}>20분</option>
              <option value={30}>30분</option>
              <option value={45}>45분</option>
              <option value={60}>1시간</option>
              <option value={90}>1시간 30분</option>
            </select>
          )}
        </div>
        
        {/* 여유 시간 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-gray-700">
              여유 시간 ⏱️
            </label>
            <button
              type="button"
              onClick={() => setUseCustomBuffer(!useCustomBuffer)}
              className="text-xs text-purple-600 hover:text-purple-800 font-medium"
            >
              {useCustomBuffer ? '선택 모드' : '직접 입력'}
            </button>
          </div>
          
          {useCustomBuffer ? (
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={formData.bufferTime}
                onChange={(e) => setFormData({ ...formData, bufferTime: Math.max(0, Number(e.target.value)) })}
                className="input"
                min="0"
                step="5"
                placeholder="분"
              />
              <span className="text-gray-600 font-medium">분</span>
            </div>
          ) : (
            <select
              value={formData.bufferTime}
              onChange={(e) => setFormData({ ...formData, bufferTime: Number(e.target.value) })}
              className="input"
            >
              <option value={0}>없음</option>
              <option value={5}>5분</option>
              <option value={10}>10분</option>
              <option value={15}>15분</option>
              <option value={20}>20분</option>
              <option value={30}>30분</option>
            </select>
          )}
        </div>
      </div>
      
      {/* 카테고리 및 중요도 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            카테고리 📁
          </label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as AlarmCategory })}
            className="input"
          >
            <option value="school">🏫 학교</option>
            <option value="work">💼 업무</option>
            <option value="appointment">📅 약속</option>
            <option value="exercise">🏃 운동</option>
            <option value="meeting">👥 회의</option>
            <option value="other">📌 기타</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            중요도 ⭐
          </label>
          <select
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value as Priority })}
            className="input"
          >
            <option value="low">낮음</option>
            <option value="medium">보통</option>
            <option value="high">높음</option>
            <option value="urgent">긴급</option>
          </select>
        </div>
      </div>
      
      {/* 반복 설정 */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          반복 🔄
        </label>
        <select
          value={formData.repeat}
          onChange={(e) => setFormData({ ...formData, repeat: e.target.value as RepeatType })}
          className="input"
        >
          <option value="once">한 번만</option>
          <option value="daily">매일</option>
          <option value="weekdays">평일 (월~금)</option>
          <option value="weekends">주말 (토~일)</option>
        </select>
      </div>
      
      {/* 위치 */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          위치 📍 (선택)
        </label>
        <input
          type="text"
          value={formData.locationName}
          onChange={(e) => setFormData({ ...formData, locationName: e.target.value })}
          placeholder="예: 강남역 2번 출구"
          className="input"
        />
      </div>
      
      {/* 버튼 */}
      <div className="flex gap-3">
        <Button type="submit" fullWidth>
          {initialData?.id ? '수정하기' : '알람 추가'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel} fullWidth>
          취소
        </Button>
      </div>
    </form>
  );
}

