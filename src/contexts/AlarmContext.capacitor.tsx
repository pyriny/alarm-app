import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Alarm } from '../types/alarm.types';
import { saveAlarms, loadAlarms } from '../utils/capacitorStorageHelper';

interface AlarmState {
  alarms: Alarm[];
  loading: boolean;
  error: string | null;
}

type AlarmAction =
  | { type: 'ADD_ALARM'; payload: Alarm }
  | { type: 'UPDATE_ALARM'; payload: Alarm }
  | { type: 'DELETE_ALARM'; payload: string }
  | { type: 'TOGGLE_ALARM'; payload: string }
  | { type: 'COMPLETE_ALARM'; payload: string }
  | { type: 'LOAD_ALARMS'; payload: Alarm[] }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' };

const initialState: AlarmState = {
  alarms: [],
  loading: true,
  error: null
};

function alarmReducer(state: AlarmState, action: AlarmAction): AlarmState {
  switch (action.type) {
    case 'ADD_ALARM':
      return {
        ...state,
        alarms: [...state.alarms, action.payload],
        error: null
      };
    
    case 'UPDATE_ALARM':
      return {
        ...state,
        alarms: state.alarms.map(alarm =>
          alarm.id === action.payload.id ? action.payload : alarm
        ),
        error: null
      };
    
    case 'DELETE_ALARM':
      return {
        ...state,
        alarms: state.alarms.filter(alarm => alarm.id !== action.payload),
        error: null
      };
    
    case 'TOGGLE_ALARM':
      return {
        ...state,
        alarms: state.alarms.map(alarm =>
          alarm.id === action.payload
            ? { ...alarm, isActive: !alarm.isActive, updatedAt: new Date() }
            : alarm
        ),
        error: null
      };
    
    case 'COMPLETE_ALARM':
      return {
        ...state,
        alarms: state.alarms.map(alarm =>
          alarm.id === action.payload
            ? { ...alarm, isCompleted: true, updatedAt: new Date() }
            : alarm
        ),
        error: null
      };
    
    case 'LOAD_ALARMS':
      return {
        ...state,
        alarms: action.payload,
        loading: false,
        error: null
      };
    
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
    
    default:
      return state;
  }
}

interface AlarmContextType {
  state: AlarmState;
  dispatch: React.Dispatch<AlarmAction>;
}

const AlarmContext = createContext<AlarmContextType | null>(null);

export function AlarmProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(alarmReducer, initialState);
  
  // 초기 로드 (비동기)
  useEffect(() => {
    const loadData = async () => {
      try {
        const loadedAlarms = await loadAlarms();
        dispatch({ type: 'LOAD_ALARMS', payload: loadedAlarms });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: '알람을 불러오는데 실패했습니다.' });
      }
    };
    
    loadData();
  }, []);
  
  // 알람 변경 시 저장 (비동기)
  useEffect(() => {
    const saveData = async () => {
      if (!state.loading) {
        await saveAlarms(state.alarms);
      }
    };
    
    saveData();
  }, [state.alarms, state.loading]);
  
  return (
    <AlarmContext.Provider value={{ state, dispatch }}>
      {children}
    </AlarmContext.Provider>
  );
}

export function useAlarmContext() {
  const context = useContext(AlarmContext);
  if (!context) {
    throw new Error('useAlarmContext must be used within AlarmProvider');
  }
  return context;
}

