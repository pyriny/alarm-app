import React, { useState, useEffect } from 'react';
import { AlarmProvider } from './contexts/AlarmContext';
import { useAlarms } from './hooks/useAlarms';
import { useNotification } from './hooks/useNotification';
import { Header } from './components/layout/Header';
import { Container } from './components/layout/Container';
import { Dashboard } from './components/Dashboard';
import { AlarmList } from './components/alarm/AlarmList';
import { AlarmTimeline } from './components/alarm/AlarmTimeline';
import { AlarmForm } from './components/alarm/AlarmForm';
import { Modal } from './components/common/Modal';
import { Button } from './components/common/Button';
import { Alarm } from './types/alarm.types';
import { sendTestNotification } from './utils/notificationHelper';
import './App.css';

function AppContent() {
  const { 
    alarms,           // 모든 알람 사용 (ON/OFF 상관없이)
    addAlarm, 
    updateAlarm, 
    deleteAlarm, 
    toggleAlarm 
  } = useAlarms();
  
  const { permission, requestPermission } = useNotification();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAlarm, setEditingAlarm] = useState<Alarm | null>(null);
  const [filter, setFilter] = useState<'all' | 'today' | 'active'>('all');
  const [viewMode, setViewMode] = useState<'timeline' | 'list'>('timeline');
  
  // 알림 권한 요청
  useEffect(() => {
    if (permission === 'default') {
      requestPermission();
    }
  }, [permission, requestPermission]);
  
  const handleAddAlarm = (alarmData: Omit<Alarm, 'id' | 'createdAt' | 'updatedAt' | 'startPrepareTime' | 'startLeaveTime'>) => {
    if (editingAlarm) {
      updateAlarm({ ...editingAlarm, ...alarmData });
      setEditingAlarm(null);
    } else {
      addAlarm(alarmData);
    }
    setIsFormOpen(false);
  };
  
  const handleEdit = (alarm: Alarm) => {
    setEditingAlarm(alarm);
    setIsFormOpen(true);
  };
  
  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingAlarm(null);
  };
  
  // 필터링된 알람
  const filteredAlarms = alarms.filter(alarm => {
    // 완료된 알람은 항상 제외
    if (alarm.isCompleted) return false;
    
    // 필터에 따라 표시
    if (filter === 'active') {
      return alarm.isActive;
    }
    
    if (filter === 'today') {
      const today = new Date();
      return alarm.targetTime.toDateString() === today.toDateString();
    }
    
    // 'all' 필터: 완료되지 않은 모든 알람
    return true;
  });
  
  // 정렬 (시간순)
  const sortedAlarms = [...filteredAlarms].sort((a, b) => 
    a.targetTime.getTime() - b.targetTime.getTime()
  );
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        title="⏰ ReadyGo"
        subtitle="미리 준비하고, 늦지 않는 스마트 알람"
        action={
          <div className="flex gap-2">
            <Button 
              onClick={sendTestNotification} 
              variant="secondary" 
              size="small"
            >
              🔔 테스트
            </Button>
            <Button onClick={() => setIsFormOpen(true)} size="small">
              + 알람 추가
            </Button>
          </div>
        }
      />
      
      <Container>
        {/* 알림 권한 안내 */}
        {permission !== 'granted' && (
          <div className="card bg-yellow-50 border-2 border-yellow-200 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🔔</span>
              <div className="flex-1">
                <h3 className="font-bold text-yellow-800 mb-1">알림 권한이 필요합니다</h3>
                <p className="text-sm text-yellow-700">
                  시간에 맞춰 알림을 받으려면 브라우저 알림 권한을 허용해주세요.
                </p>
              </div>
              <Button variant="secondary" size="small" onClick={requestPermission}>
                권한 요청
              </Button>
            </div>
          </div>
        )}
        
        {/* 대시보드 */}
        <Dashboard />
        
        {/* 필터 및 뷰 모드 */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              전체 알람
            </button>
            <button
              onClick={() => setFilter('active')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === 'active'
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              활성 알람
            </button>
            <button
              onClick={() => setFilter('today')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === 'today'
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              오늘의 일정
            </button>
          </div>
          
          {/* 뷰 모드 전환 */}
          <div className="flex gap-2 bg-white rounded-lg p-1 shadow-sm">
            <button
              onClick={() => setViewMode('timeline')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                viewMode === 'timeline'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              📅 타임라인
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                viewMode === 'list'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              📋 리스트
            </button>
          </div>
        </div>
        
        {/* 알람 표시 */}
        {viewMode === 'timeline' ? (
          <AlarmTimeline
            alarms={sortedAlarms}
            onToggle={toggleAlarm}
            onDelete={deleteAlarm}
            onEdit={handleEdit}
          />
        ) : (
          <AlarmList
            alarms={sortedAlarms}
            onToggle={toggleAlarm}
            onDelete={deleteAlarm}
            onEdit={handleEdit}
            emptyMessage={
              filter === 'today' 
                ? '오늘 예정된 알람이 없습니다' 
                : '알람을 추가해보세요! 👆'
            }
          />
        )}
        
        {/* 빠른 추가 버튼 (모바일) */}
        <button
          onClick={() => setIsFormOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center text-3xl hover:scale-110 transition-transform z-50 md:hidden"
        >
          +
        </button>
      </Container>
      
      {/* 알람 추가/수정 모달 */}
      <Modal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        title={editingAlarm ? '알람 수정' : '새 알람 추가'}
        maxWidth="600px"
      >
        <AlarmForm
          initialData={editingAlarm || undefined}
          onSubmit={handleAddAlarm}
          onCancel={handleCloseForm}
        />
      </Modal>
    </div>
  );
}

function App() {
  return (
    <AlarmProvider>
      <AppContent />
    </AlarmProvider>
  );
}

export default App;
