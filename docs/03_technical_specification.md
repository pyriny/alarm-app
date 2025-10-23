# 개발 문서 - ReadyGo 기술 명세

## 1. 기술 스택

### 프론트엔드
- **Framework**: React 18.2+ with TypeScript 4.9+
- **상태관리**: React Context API + useReducer
- **스타일링**: Styled-components 6.0+
- **빌드 도구**: Create React App (CRA)
- **날짜/시간**: date-fns 2.30+

### PWA 기능
- **Service Worker**: Workbox
- **알림**: Web Notifications API
- **저장소**: LocalStorage + IndexedDB (Dexie.js)

### 개발 도구
- **패키지 관리**: npm
- **코드 포맷**: Prettier
- **린터**: ESLint
- **타입 체크**: TypeScript strict mode

---

## 2. 프로젝트 구조

```
alarm-app/
├── public/
│   ├── index.html
│   ├── manifest.json          # PWA 매니페스트
│   ├── service-worker.js      # 서비스 워커
│   └── icons/                 # 앱 아이콘
├── src/
│   ├── components/            # 재사용 가능한 컴포넌트
│   │   ├── common/           # 공통 컴포넌트
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Card.tsx
│   │   ├── alarm/            # 알람 관련 컴포넌트
│   │   │   ├── AlarmCard.tsx
│   │   │   ├── AlarmForm.tsx
│   │   │   ├── AlarmList.tsx
│   │   │   └── AlarmDetail.tsx
│   │   └── layout/           # 레이아웃 컴포넌트
│   │       ├── Header.tsx
│   │       ├── Navigation.tsx
│   │       └── Container.tsx
│   ├── contexts/             # React Context
│   │   ├── AlarmContext.tsx
│   │   ├── NotificationContext.tsx
│   │   └── ThemeContext.tsx
│   ├── hooks/                # Custom Hooks
│   │   ├── useAlarms.ts
│   │   ├── useNotification.ts
│   │   ├── useLocalStorage.ts
│   │   └── useTimeCalculation.ts
│   ├── types/                # TypeScript 타입 정의
│   │   ├── alarm.types.ts
│   │   ├── notification.types.ts
│   │   └── common.types.ts
│   ├── utils/                # 유틸리티 함수
│   │   ├── timeCalculator.ts
│   │   ├── notificationHelper.ts
│   │   ├── storageHelper.ts
│   │   └── dateFormatter.ts
│   ├── constants/            # 상수
│   │   ├── colors.ts
│   │   ├── defaultValues.ts
│   │   └── notificationMessages.ts
│   ├── styles/               # 글로벌 스타일
│   │   ├── GlobalStyle.ts
│   │   ├── theme.ts
│   │   └── mediaQueries.ts
│   ├── pages/                # 페이지 컴포넌트
│   │   ├── Home.tsx
│   │   ├── AlarmCreate.tsx
│   │   └── Settings.tsx
│   ├── App.tsx              # 메인 앱 컴포넌트
│   ├── index.tsx            # 진입점
│   └── serviceWorkerRegistration.ts
├── docs/                     # 문서
├── package.json
├── tsconfig.json
└── README.md
```

---

## 3. 데이터 모델

### 3.1 Alarm 타입

```typescript
interface Alarm {
  id: string;                    // UUID
  title: string;                 // 알람 제목
  targetTime: Date;              // 목표 도착 시간
  preparationTime: number;       // 준비 시간 (분)
  travelTime: number;            // 이동 시간 (분)
  bufferTime: number;            // 여유 시간 (분)
  
  // 계산된 알림 시간들
  startPrepareTime: Date;        // 준비 시작 알림
  startLeaveTime: Date;          // 출발 알림
  
  // 반복 설정
  repeat: RepeatType;
  repeatDays?: number[];         // 0=일, 1=월, ..., 6=토
  
  // 카테고리 및 중요도
  category: AlarmCategory;
  priority: Priority;
  
  // 위치 정보 (선택)
  location?: Location;
  
  // 상태
  isActive: boolean;
  isCompleted: boolean;
  
  // 메타데이터
  createdAt: Date;
  updatedAt: Date;
}

type RepeatType = 'once' | 'daily' | 'weekly' | 'weekdays' | 'weekends' | 'custom';

type AlarmCategory = 'school' | 'work' | 'appointment' | 'exercise' | 'other';

type Priority = 'low' | 'medium' | 'high' | 'urgent';

interface Location {
  name: string;
  address?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}
```

### 3.2 Notification 타입

```typescript
interface NotificationConfig {
  id: string;
  alarmId: string;
  type: NotificationType;
  scheduledTime: Date;
  title: string;
  body: string;
  icon?: string;
  requireInteraction: boolean;
  isSent: boolean;
}

type NotificationType = 'prepare' | 'leave' | 'arrive' | 'reminder';
```

### 3.3 UserSettings 타입

```typescript
interface UserSettings {
  theme: 'light' | 'dark' | 'auto';
  defaultPreparationTime: number;
  defaultBufferTime: number;
  notificationSound: boolean;
  notificationVibration: boolean;
  persona?: PersonaType;
}

type PersonaType = 'middle-school' | 'high-school' | 'university' | 'job-seeker' | 'worker';
```

---

## 4. 핵심 알고리즘

### 4.1 시간 계산 알고리즘

```typescript
/**
 * 알람 시간 계산
 * @param targetTime - 목표 도착 시간
 * @param preparationTime - 준비 시간 (분)
 * @param travelTime - 이동 시간 (분)
 * @param bufferTime - 여유 시간 (분)
 * @returns 알림 시간들
 */
function calculateAlarmTimes(
  targetTime: Date,
  preparationTime: number,
  travelTime: number,
  bufferTime: number = 0
): {
  startPrepare: Date;
  startLeave: Date;
  warningLeave: Date;
} {
  const totalMinutesBefore = preparationTime + travelTime + bufferTime;
  
  // 준비 시작 시간
  const startPrepare = subMinutes(targetTime, totalMinutesBefore);
  
  // 출발 시간
  const startLeave = subMinutes(targetTime, travelTime + bufferTime);
  
  // 출발 5분 전 경고
  const warningLeave = subMinutes(startLeave, 5);
  
  return {
    startPrepare,
    startLeave,
    warningLeave
  };
}
```

### 4.2 반복 일정 체크 알고리즘

```typescript
/**
 * 오늘 발동해야 하는 알람인지 확인
 */
function shouldTriggerToday(alarm: Alarm): boolean {
  const today = new Date();
  const dayOfWeek = today.getDay();
  
  switch (alarm.repeat) {
    case 'once':
      return isSameDay(alarm.targetTime, today);
    
    case 'daily':
      return true;
    
    case 'weekly':
      return alarm.repeatDays?.includes(dayOfWeek) ?? false;
    
    case 'weekdays':
      return dayOfWeek >= 1 && dayOfWeek <= 5;
    
    case 'weekends':
      return dayOfWeek === 0 || dayOfWeek === 6;
    
    default:
      return false;
  }
}
```

### 4.3 알림 스케줄링

```typescript
/**
 * 알림 예약
 */
function scheduleNotifications(alarm: Alarm): void {
  const { startPrepare, startLeave, warningLeave } = calculateAlarmTimes(
    alarm.targetTime,
    alarm.preparationTime,
    alarm.travelTime,
    alarm.bufferTime
  );
  
  // 준비 시작 알림
  scheduleNotification({
    id: `${alarm.id}-prepare`,
    alarmId: alarm.id,
    type: 'prepare',
    scheduledTime: startPrepare,
    title: '준비 시작! ⏰',
    body: `${alarm.title} - 지금 준비를 시작하세요!`,
    requireInteraction: true
  });
  
  // 출발 경고 알림
  scheduleNotification({
    id: `${alarm.id}-warning`,
    alarmId: alarm.id,
    type: 'reminder',
    scheduledTime: warningLeave,
    title: '출발 임박! ⚠️',
    body: '5분 후 출발해야 합니다!',
    requireInteraction: true
  });
  
  // 출발 알림
  scheduleNotification({
    id: `${alarm.id}-leave`,
    alarmId: alarm.id,
    type: 'leave',
    scheduledTime: startLeave,
    title: '지금 출발! 🚪',
    body: '지금 출발하세요!',
    requireInteraction: true
  });
}
```

---

## 5. 상태 관리

### 5.1 AlarmContext

```typescript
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
  | { type: 'LOAD_ALARMS'; payload: Alarm[] }
  | { type: 'SET_ERROR'; payload: string };

const AlarmContext = createContext<{
  state: AlarmState;
  dispatch: Dispatch<AlarmAction>;
} | null>(null);
```

### 5.2 Custom Hooks

```typescript
// useAlarms Hook
function useAlarms() {
  const context = useContext(AlarmContext);
  if (!context) throw new Error('useAlarms must be used within AlarmProvider');
  
  const { state, dispatch } = context;
  
  const addAlarm = useCallback((alarm: Omit<Alarm, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newAlarm: Alarm = {
      ...alarm,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    dispatch({ type: 'ADD_ALARM', payload: newAlarm });
    saveToStorage(newAlarm);
    scheduleNotifications(newAlarm);
  }, [dispatch]);
  
  const updateAlarm = useCallback((alarm: Alarm) => {
    dispatch({ type: 'UPDATE_ALARM', payload: alarm });
    saveToStorage(alarm);
    rescheduleNotifications(alarm);
  }, [dispatch]);
  
  const deleteAlarm = useCallback((id: string) => {
    dispatch({ type: 'DELETE_ALARM', payload: id });
    removeFromStorage(id);
    cancelNotifications(id);
  }, [dispatch]);
  
  return {
    alarms: state.alarms,
    loading: state.loading,
    error: state.error,
    addAlarm,
    updateAlarm,
    deleteAlarm
  };
}
```

---

## 6. 로컬 스토리지 전략

### 6.1 데이터 저장 구조

```typescript
// LocalStorage Keys
const STORAGE_KEYS = {
  ALARMS: 'readygo_alarms',
  SETTINGS: 'readygo_settings',
  HISTORY: 'readygo_history'
};

// Storage Helper
class StorageManager {
  // 알람 저장
  saveAlarms(alarms: Alarm[]): void {
    const serialized = JSON.stringify(alarms);
    localStorage.setItem(STORAGE_KEYS.ALARMS, serialized);
  }
  
  // 알람 불러오기
  loadAlarms(): Alarm[] {
    const data = localStorage.getItem(STORAGE_KEYS.ALARMS);
    if (!data) return [];
    
    const parsed = JSON.parse(data);
    // Date 객체 복원
    return parsed.map((alarm: any) => ({
      ...alarm,
      targetTime: new Date(alarm.targetTime),
      startPrepareTime: new Date(alarm.startPrepareTime),
      startLeaveTime: new Date(alarm.startLeaveTime),
      createdAt: new Date(alarm.createdAt),
      updatedAt: new Date(alarm.updatedAt)
    }));
  }
  
  // 설정 저장
  saveSettings(settings: UserSettings): void {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }
  
  // 설정 불러오기
  loadSettings(): UserSettings {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return data ? JSON.parse(data) : getDefaultSettings();
  }
}
```

---

## 7. 알림 시스템 구현

### 7.1 권한 요청

```typescript
async function requestNotificationPermission(): Promise<boolean> {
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
```

### 7.2 알림 발송

```typescript
function sendNotification(config: NotificationConfig): void {
  if (Notification.permission !== 'granted') return;
  
  const notification = new Notification(config.title, {
    body: config.body,
    icon: config.icon || '/logo192.png',
    badge: '/logo192.png',
    tag: config.id,
    requireInteraction: config.requireInteraction,
    vibrate: [200, 100, 200],
    data: {
      alarmId: config.alarmId,
      type: config.type
    }
  });
  
  notification.onclick = (event) => {
    event.preventDefault();
    window.focus();
    notification.close();
    // 해당 알람 상세 페이지로 이동
    navigateToAlarm(config.alarmId);
  };
}
```

### 7.3 백그라운드 알림 (Service Worker)

```javascript
// service-worker.js
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  event.waitUntil(
    clients.openWindow('/')
  );
});

// 정기적으로 알람 체크
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'check-alarms') {
    event.waitUntil(checkAndSendAlarms());
  }
});
```

---

## 8. 반응형 디자인 구현

### 8.1 Media Queries

```typescript
// styles/mediaQueries.ts
export const breakpoints = {
  mobile: '320px',
  tablet: '768px',
  desktop: '1024px'
};

export const media = {
  mobile: `@media (max-width: ${breakpoints.tablet})`,
  tablet: `@media (min-width: ${breakpoints.tablet}) and (max-width: ${breakpoints.desktop})`,
  desktop: `@media (min-width: ${breakpoints.desktop})`
};
```

### 8.2 반응형 컴포넌트 예시

```typescript
import styled from 'styled-components';
import { media } from '../styles/mediaQueries';

const Container = styled.div`
  padding: 16px;
  
  ${media.mobile} {
    padding: 12px;
  }
  
  ${media.tablet} {
    padding: 20px;
    max-width: 768px;
    margin: 0 auto;
  }
  
  ${media.desktop} {
    padding: 24px;
    max-width: 1200px;
    margin: 0 auto;
  }
`;
```

---

## 9. PWA 설정

### 9.1 manifest.json

```json
{
  "short_name": "ReadyGo",
  "name": "ReadyGo - 사전 준비 알림 앱",
  "icons": [
    {
      "src": "favicon.ico",
      "sizes": "64x64 32x32 24x24 16x16",
      "type": "image/x-icon"
    },
    {
      "src": "logo192.png",
      "type": "image/png",
      "sizes": "192x192"
    },
    {
      "src": "logo512.png",
      "type": "image/png",
      "sizes": "512x512"
    }
  ],
  "start_url": ".",
  "display": "standalone",
  "theme_color": "#4A90E2",
  "background_color": "#ffffff"
}
```

### 9.2 Service Worker 등록

```typescript
// index.tsx
import * as serviceWorkerRegistration from './serviceWorkerRegistration';

// PWA 등록
serviceWorkerRegistration.register({
  onSuccess: () => console.log('Service Worker registered'),
  onUpdate: (registration) => {
    console.log('New version available');
    // 업데이트 알림 표시
  }
});
```

---

## 10. 성능 최적화

### 10.1 React 최적화
- `React.memo`로 불필요한 리렌더링 방지
- `useMemo`, `useCallback`으로 값/함수 메모이제이션
- 가상 스크롤링 (react-window) 고려 (알람 리스트가 많을 경우)

### 10.2 번들 크기 최적화
- Code Splitting (React.lazy)
- Tree Shaking
- 이미지 최적화

### 10.3 로딩 전략
- Skeleton UI
- Lazy Loading
- Suspense Boundary

---

## 11. 테스트 전략

### 11.1 단위 테스트
- 유틸리티 함수 테스트
- Custom Hooks 테스트
- 컴포넌트 로직 테스트

### 11.2 통합 테스트
- 알람 생성 플로우
- 알림 발송 시나리오
- 로컬 스토리지 CRUD

### 11.3 E2E 테스트
- 사용자 시나리오 테스트
- 크로스 브라우저 테스트
- 반응형 테스트

---

## 12. 배포 전략

### 12.1 호스팅
- **추천**: Vercel, Netlify (무료, PWA 지원)
- **대안**: GitHub Pages, Firebase Hosting

### 12.2 CI/CD
```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - run: npm run deploy
```

### 12.3 환경 변수
```env
REACT_APP_VERSION=1.0.0
REACT_APP_API_URL=https://api.readygo.app
```

---

## 13. 보안 고려사항

### 13.1 데이터 보안
- LocalStorage 데이터 암호화 (민감 정보 있을 경우)
- XSS 방지 (React가 기본적으로 처리)
- HTTPS 필수

### 13.2 권한 관리
- 알림 권한 최소화
- 위치 정보 사용 시 명시적 동의

---

## 14. 접근성 (a11y)

### 14.1 ARIA 레이블
```tsx
<button aria-label="알람 추가">
  <PlusIcon />
</button>
```

### 14.2 키보드 네비게이션
- Tab 순서 관리
- Enter/Space로 액션 실행
- ESC로 모달 닫기

### 14.3 시각적 접근성
- 충분한 색상 대비 (WCAG AA 이상)
- 텍스트 크기 조정 가능
- 다크 모드 지원

---

## 15. 개발 일정

### Week 1
- ✅ 프로젝트 셋업
- ✅ 기본 컴포넌트 구조
- ✅ 알람 CRUD 구현
- ✅ 로컬 스토리지 연동

### Week 2
- ✅ 알림 시스템 구현
- ✅ 시간 계산 로직
- ✅ 반응형 UI
- ✅ PWA 설정

### Week 3 (선택)
- 📊 통계 기능
- 🎨 고급 UI/UX
- 🧪 테스트 작성
- 📝 문서화

---

## 16. 참고 자료

- [React 공식 문서](https://react.dev/)
- [Web Notifications API](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API)
- [Service Worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [PWA 가이드](https://web.dev/progressive-web-apps/)

