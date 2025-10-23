# Capacitor 구현 가이드

## 🎯 목표

기존 ReadyGo 웹 앱을 **Capacitor**를 사용하여 iOS/Android 네이티브 앱으로 변환하고, **백그라운드 알람** 기능을 구현합니다.

---

## 📋 개발 일정 상세

### 총 개발 기간: **10-14일 (2주)**

| 단계 | 작업 | 일수 | 누적 |
|------|------|------|------|
| 1 | 환경 설정 | 2일 | 2일 |
| 2 | 플러그인 통합 | 3일 | 5일 |
| 3 | 백그라운드 알람 | 3일 | 8일 |
| 4 | 테스트 및 최적화 | 2일 | 10일 |
| 5 | 앱스토어 배포 준비 | 2-4일 | 12-14일 |

---

## Day 1-2: 환경 설정 및 Capacitor 추가

### Day 1 오전: Capacitor 설치 (4시간)

```bash
cd alarm-app

# 1. Capacitor 설치
npm install @capacitor/core @capacitor/cli

# 2. 프로젝트 초기화
npx cap init "ReadyGo" "com.readygo.alarmapp" --web-dir=build

# 3. 필수 플러그인 설치
npm install @capacitor/app
npm install @capacitor/storage
npm install @capacitor/local-notifications
npm install @capacitor/splash-screen
npm install @capacitor/status-bar

# 4. 백그라운드 플러그인
npm install capacitor-plugin-background-mode
```

**산출물**: package.json 업데이트, capacitor.config.ts 생성

---

### Day 1 오후: 플랫폼 추가 (4시간)

```bash
# Android 플랫폼 추가
npx cap add android

# iOS 플랫폼 추가 (Mac에서만)
npx cap add ios

# 빌드 및 동기화
npm run build
npx cap sync
```

**파일 구조**:
```
alarm-app/
├── android/          # Android 프로젝트
├── ios/              # iOS 프로젝트
├── capacitor.config.ts
└── ...
```

**산출물**: android/, ios/ 폴더 생성

---

### Day 2 오전: Android Studio 설정 (4시간)

**1. Android Studio 열기**
```bash
npx cap open android
```

**2. 필수 설정**
```kotlin
// android/app/src/main/AndroidManifest.xml
<manifest>
  <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
  <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />
  <uses-permission android:name="android.permission.USE_EXACT_ALARM" />
  <uses-permission android:name="android.permission.WAKE_LOCK" />
  <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
  <uses-permission android:name="android.permission.VIBRATE" />
  
  <application>
    <receiver android:name=".BootReceiver" android:enabled="true" android:exported="true">
      <intent-filter>
        <action android:name="android.intent.action.BOOT_COMPLETED" />
      </intent-filter>
    </receiver>
  </application>
</manifest>
```

**3. 에뮬레이터 실행**
- AVD Manager → Create Virtual Device
- Pixel 5, API 33 (Android 13)
- 앱 실행 테스트

**산출물**: Android 앱 실행 확인

---

### Day 2 오후: iOS 설정 (4시간, Mac만)

**1. Xcode 열기**
```bash
npx cap open ios
```

**2. 필수 설정**
```xml
<!-- ios/App/App/Info.plist -->
<dict>
  <key>UIBackgroundModes</key>
  <array>
    <string>fetch</string>
    <string>remote-notification</string>
    <string>processing</string>
  </array>
  
  <key>NSUserNotificationsUsageDescription</key>
  <string>ReadyGo가 알람 시간에 알림을 보내기 위해 알림 권한이 필요합니다.</string>
</dict>
```

**3. Capabilities 설정**
- Xcode → Signing & Capabilities
- + Capability → Background Modes 추가
- ☑️ Background fetch
- ☑️ Remote notifications

**4. 시뮬레이터 실행**
- iPhone 14 Pro 선택
- Build & Run

**산출물**: iOS 앱 실행 확인

---

## Day 3-5: 플러그인 통합 및 알람 구현

### Day 3: Local Notifications 플러그인 (8시간)

#### 3.1 플러그인 초기화
```typescript
// src/services/NotificationService.ts
import { LocalNotifications } from '@capacitor/local-notifications';

export class NotificationService {
  static async initialize() {
    // 권한 요청
    const permission = await LocalNotifications.requestPermissions();
    
    if (permission.display === 'granted') {
      // 알림 채널 생성 (Android)
      await LocalNotifications.createChannel({
        id: 'alarm-channel',
        name: 'Alarm Notifications',
        description: 'ReadyGo 알람 알림',
        importance: 5,
        visibility: 1,
        sound: 'alarm.wav',
        vibration: true,
      });
      
      return true;
    }
    
    return false;
  }
  
  static async scheduleAlarm(alarm: Alarm) {
    const notifications = [];
    
    // 준비 시작 알림
    notifications.push({
      title: "⏰ 준비 시작!",
      body: `${alarm.title} - 지금 준비를 시작하세요!`,
      id: parseInt(alarm.id.substring(0, 8), 16) * 10 + 1,
      schedule: {
        at: alarm.startPrepareTime,
        allowWhileIdle: true
      },
      sound: 'alarm_prepare.wav',
      attachments: null,
      actionTypeId: "",
      extra: {
        alarmId: alarm.id,
        type: 'prepare'
      }
    });
    
    // 출발 알림
    notifications.push({
      title: "🚪 지금 출발!",
      body: `${alarm.title} - 지금 출발하세요!`,
      id: parseInt(alarm.id.substring(0, 8), 16) * 10 + 2,
      schedule: {
        at: alarm.startLeaveTime,
        allowWhileIdle: true
      },
      sound: 'alarm_leave.wav',
      attachments: null,
      actionTypeId: "",
      extra: {
        alarmId: alarm.id,
        type: 'leave'
      }
    });
    
    // 알림 예약
    await LocalNotifications.schedule({
      notifications
    });
  }
  
  static async cancelAlarm(alarmId: string) {
    const id1 = parseInt(alarmId.substring(0, 8), 16) * 10 + 1;
    const id2 = parseInt(alarmId.substring(0, 8), 16) * 10 + 2;
    
    await LocalNotifications.cancel({
      notifications: [{ id: id1 }, { id: id2 }]
    });
  }
  
  static async getPendingNotifications() {
    const result = await LocalNotifications.getPending();
    return result.notifications;
  }
}
```

**테스트**:
```typescript
// 1분 후 알림 테스트
await NotificationService.scheduleAlarm({
  id: 'test-1',
  title: '테스트 알람',
  startPrepareTime: new Date(Date.now() + 60000),
  startLeaveTime: new Date(Date.now() + 120000),
  // ...
});
```

**소요 시간**: 8시간

---

### Day 4: Background Mode 구현 (8시간)

#### 4.1 Background Mode 플러그인 설정
```typescript
// src/services/BackgroundService.ts
import { Plugins } from '@capacitor/core';
const { BackgroundMode } = Plugins;

export class BackgroundService {
  static async enable() {
    // 백그라운드 모드 활성화
    await BackgroundMode.enable();
    
    // 설정
    await BackgroundMode.setSettings({
      title: 'ReadyGo 실행 중',
      text: '알람이 예약되어 있습니다',
      icon: 'icon',
      color: '#667eea',
      resume: true,
      hidden: false,
      bigText: false
    });
  }
  
  static async disable() {
    await BackgroundMode.disable();
  }
  
  static async isEnabled() {
    return await BackgroundMode.isEnabled();
  }
}
```

**Android 네이티브 코드**:
```kotlin
// android/app/src/main/java/.../MainActivity.kt
import android.os.PowerManager
import android.provider.Settings

class MainActivity : BridgeActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    
    // 배터리 최적화 무시 요청
    requestBatteryOptimizationExemption()
  }
  
  private fun requestBatteryOptimizationExemption() {
    val pm = getSystemService(Context.POWER_SERVICE) as PowerManager
    val packageName = packageName
    
    if (!pm.isIgnoringBatteryOptimizations(packageName)) {
      val intent = Intent().apply {
        action = Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS
        data = Uri.parse("package:$packageName")
      }
      startActivity(intent)
    }
  }
}
```

**소요 시간**: 8시간

---

### Day 5: 재부팅 복구 및 통합 (8시간)

#### 5.1 재부팅 리스너
```typescript
// src/services/BootService.ts
import { App } from '@capacitor/app';
import { Storage } from '@capacitor/storage';

export class BootService {
  static async init() {
    // 앱 시작 시 알람 복구
    App.addListener('appStateChange', async (state) => {
      if (state.isActive) {
        await this.restoreAlarms();
      }
    });
  }
  
  static async restoreAlarms() {
    // 저장된 알람 불러오기
    const { value } = await Storage.get({ key: 'alarms' });
    if (!value) return;
    
    const alarms = JSON.parse(value);
    
    // 활성 알람 재등록
    for (const alarm of alarms) {
      if (alarm.isActive && !alarm.isCompleted) {
        // 이미 지난 알람은 제외
        if (new Date(alarm.targetTime) > new Date()) {
          await NotificationService.scheduleAlarm(alarm);
        }
      }
    }
  }
}
```

**Android BootReceiver**:
```kotlin
// android/app/src/main/java/.../BootReceiver.kt
class BootReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BOOT_COMPLETED) {
            // 앱 시작
            val launchIntent = context.packageManager
                .getLaunchIntentForPackage(context.packageName)
            launchIntent?.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            context.startActivity(launchIntent)
        }
    }
}
```

**소요 시간**: 8시간

---

## Day 6-8: 테스트 및 버그 수정

### Day 6: 기능 테스트 (8시간)

#### 테스트 시나리오
```
시나리오 1: 앱 실행 중 알람
- 알람 등록 → 예약 시간 대기 → 알림 발동 확인

시나리오 2: 앱 백그라운드 알람
- 알람 등록 → 홈 버튼 → 시간 대기 → 알림 확인

시나리오 3: 앱 종료 후 알람
- 알람 등록 → 앱 종료 → 시간 대기 → 알림 확인 ✅

시나리오 4: 재부팅 후 알람
- 알람 등록 → 기기 재부팅 → 알람 복구 확인 ✅

시나리오 5: 배터리 세이버 모드
- 알람 등록 → 배터리 세이버 ON → 알람 확인

시나리오 6: 반복 알람
- 반복 알람 등록 → 다음 날 자동 재등록 확인
```

**체크리스트**:
- [ ] 모든 시나리오 통과
- [ ] 알람 정확도 99%+
- [ ] 소리 정상 재생
- [ ] 진동 작동
- [ ] 알림 클릭 시 앱 열림

**소요 시간**: 8시간

---

### Day 7: 크로스 플랫폼 테스트 (8시간)

#### Android 테스트
```
테스트 기기:
- 에뮬레이터: API 33 (Android 13)
- 실제 기기: Samsung Galaxy, Pixel

체크 항목:
- [ ] 알람 정상 작동
- [ ] 백그라운드 작동
- [ ] 재부팅 복구
- [ ] 배터리 최적화 무시
- [ ] 알림 소리
```

#### iOS 테스트
```
테스트 기기:
- 시뮬레이터: iPhone 14 Pro
- 실제 기기: iPhone (iOS 14+)

체크 항목:
- [ ] 알람 정상 작동
- [ ] 백그라운드 알림
- [ ] 포그라운드/백그라운드 전환
- [ ] 알림 소리
```

**소요 시간**: 8시간

---

### Day 8: 버그 수정 및 최적화 (8시간)

#### 일반적인 이슈 및 해결

**Issue 1: Android 알람이 안 울림**
```kotlin
// 해결: 배터리 최적화 제외 요청
Intent intent = new Intent();
intent.setAction(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
intent.setData(Uri.parse("package:" + getPackageName()));
startActivity(intent);
```

**Issue 2: iOS 백그라운드 제한**
```swift
// 해결: Local Notification 사용 (Background Fetch 대신)
// Local Notification은 시스템이 관리하므로 정확함
```

**Issue 3: 알람 ID 충돌**
```typescript
// 해결: 고유 ID 생성
const notificationId = parseInt(
  alarm.id.substring(0, 8), 
  16
) % 2147483647; // Int32 최대값
```

**소요 시간**: 8시간

---

## Day 9-10: 앱스토어 배포 준비

### Day 9: 앱 아이콘 및 스플래시 (8시간)

#### 앱 아이콘 생성
```bash
# 아이콘 생성 도구
npm install -g @capacitor/assets

# 아이콘 파일 준비 (1024x1024 PNG)
# alarm-app/resources/icon.png

# 자동 생성
npx capacitor-assets generate
```

**생성되는 파일**:
- Android: mipmap-* 폴더에 다양한 크기
- iOS: Assets.xcassets에 AppIcon

#### 스플래시 스크린
```bash
# 스플래시 이미지 준비 (2732x2732 PNG)
# alarm-app/resources/splash.png

# 자동 생성
npx capacitor-assets generate
```

**커스터마이징**:
```typescript
// capacitor.config.ts
const config: CapacitorConfig = {
  appId: 'com.readygo.alarmapp',
  appName: 'ReadyGo',
  webDir: 'build',
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#667eea",
      androidSplashResourceName: "splash",
      iosSplashResourceName: "Splash",
    },
  },
};
```

**소요 시간**: 8시간

---

### Day 10: 스토어 자료 준비 (8시간)

#### 스크린샷 촬영
```
필요한 스크린샷:
- iPhone 14 Pro Max (6.7")
- iPhone 8 Plus (5.5")
- iPad Pro 12.9"
- Android Phone
- Android Tablet

화면:
1. 대시보드 (알람 리스트)
2. 알람 추가 화면
3. 타임라인 뷰
4. 알림 예시
5. 템플릿 선택
```

#### 앱 설명 작성
```
제목: ReadyGo - 스마트 알람
부제: 미리 준비하고, 늦지 않는 알람 앱

설명:
알람을 등록해도 늘 늦으시나요?
ReadyGo는 준비 시간을 고려한 스마트 알람입니다.

주요 기능:
• 준비 시간 자동 계산
• 3단계 알림 (준비 → 출발 → 도착)
• 템플릿 기반 빠른 등록
• 타임라인으로 일정 관리
• 백그라운드 알람 (앱 꺼도 작동!)

페르소나:
학생, 직장인, 모든 바쁜 사람들을 위한 필수 앱!
```

**키워드**:
```
알람, 스마트 알람, 준비 시간, 일정 관리, 타임 관리,
늦지 않기, 시간 약속, 학교, 출근, 면접
```

**소요 시간**: 8시간

---

## Day 11-12: 앱스토어 제출

### Day 11: Google Play 제출 (4시간)

#### 1. APK/AAB 빌드
```bash
cd android

# Release 빌드
./gradlew assembleRelease

# 또는 App Bundle (추천)
./gradlew bundleRelease

# 서명
# keystore 생성 및 서명 필요
```

#### 2. Google Play Console
```
1. https://play.google.com/console 접속
2. Create app 클릭
3. 앱 정보 입력:
   - 이름: ReadyGo
   - 언어: 한국어
   - 앱/게임: 앱
   - 무료/유료: 무료
   
4. 개인정보 처리방침 URL
5. 앱 콘텐츠 등급
6. 타겟 층 선택
7. 스토어 등록 정보:
   - 스크린샷 업로드
   - 아이콘 업로드
   - 설명 입력
   
8. 프로덕션 트랙에 APK/AAB 업로드
9. 검토 제출
```

**소요 시간**: 4시간

---

### Day 12: App Store 제출 (4시간, Mac)

#### 1. Archive 빌드
```
Xcode:
1. Product → Scheme → Edit Scheme
2. Run → Build Configuration → Release
3. Generic iOS Device 선택
4. Product → Archive
5. 빌드 완료 대기 (10-20분)
```

#### 2. App Store Connect
```
1. https://appstoreconnect.apple.com 접속
2. My Apps → + 버튼 → New App
3. 앱 정보:
   - 플랫폼: iOS
   - 이름: ReadyGo
   - 언어: Korean
   - Bundle ID: com.readygo.alarmapp
   - SKU: readygo-001
   
4. 가격 및 사용 가능: 무료
5. 앱 정보:
   - 카테고리: Productivity
   - 연령 등급: 4+
   
6. 버전 정보:
   - 스크린샷 업로드
   - 설명 입력
   - 키워드 입력
   - 지원 URL
   
7. Build → Archive 선택
8. Submit for Review
```

**심사 시간**: 1-3일

**소요 시간**: 4시간

---

## Day 13-14: 예비일

### 심사 대기 중 작업
- 버그 수정
- 문서 업데이트
- 마케팅 자료 준비
- SNS 홍보 준비

---

## 🔧 코드 마이그레이션 가이드

### LocalStorage → Capacitor Storage

**기존 코드 (웹)**:
```typescript
// src/utils/storageHelper.ts
export function saveAlarms(alarms: Alarm[]): void {
  const serialized = JSON.stringify(alarms);
  localStorage.setItem('readygo_alarms', serialized);
}

export function loadAlarms(): Alarm[] {
  const data = localStorage.getItem('readygo_alarms');
  return data ? JSON.parse(data) : [];
}
```

**변경 후 (Capacitor)**:
```typescript
// src/utils/storageHelper.ts
import { Storage } from '@capacitor/storage';

export async function saveAlarms(alarms: Alarm[]): Promise<void> {
  const serialized = JSON.stringify(alarms);
  await Storage.set({
    key: 'readygo_alarms',
    value: serialized
  });
}

export async function loadAlarms(): Promise<Alarm[]> {
  const { value } = await Storage.get({ key: 'readygo_alarms' });
  if (!value) return [];
  
  const parsed = JSON.parse(value);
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
```

**변경 사항**: 
- 동기 → 비동기 (async/await)
- localStorage → Storage.get/set

---

### Web Notifications → Local Notifications

**기존 코드 (웹)**:
```typescript
// src/utils/notificationHelper.ts
export function sendNotification(config: NotificationConfig): void {
  new Notification(config.title, {
    body: config.body,
    icon: '/logo192.png',
  });
}
```

**변경 후 (Capacitor)**:
```typescript
// src/services/NotificationService.ts
import { LocalNotifications } from '@capacitor/local-notifications';

export async function sendNotification(config: NotificationConfig): Promise<void> {
  await LocalNotifications.schedule({
    notifications: [{
      title: config.title,
      body: config.body,
      id: Date.now(),
      schedule: {
        at: config.scheduledTime,
        allowWhileIdle: true
      },
      sound: 'alarm.wav',
      extra: config.data
    }]
  });
}
```

---

## 🎨 UI 변경 사항 (최소)

### 거의 변경 없음!

Capacitor는 웹뷰를 사용하므로:
- ✅ 기존 React 컴포넌트 그대로 사용
- ✅ Tailwind CSS 그대로 사용
- ✅ CSS 애니메이션 그대로 작동

### 추가할 화면만

**1. 온보딩 화면**
```typescript
// src/screens/OnboardingScreen.tsx
export function OnboardingScreen() {
  return (
    <div className="onboarding">
      <h1>ReadyGo에 오신 것을 환영합니다! 🎉</h1>
      
      <div className="step">
        <h2>1. 알림 권한 허용</h2>
        <p>시간에 맞춰 알람을 받으려면 필요합니다</p>
        <button onClick={requestNotificationPermission}>
          권한 요청
        </button>
      </div>
      
      <div className="step">
        <h2>2. 백그라운드 실행 허용</h2>
        <p>앱을 닫아도 알람이 울립니다</p>
        <button onClick={enableBackgroundMode}>
          허용하기
        </button>
      </div>
      
      <div className="step">
        <h2>3. 배터리 최적화 무시</h2>
        <p>정확한 시간에 알람을 받으려면 필요합니다</p>
        <button onClick={requestBatteryOptimization}>
          설정하기
        </button>
      </div>
    </div>
  );
}
```

**2. 권한 설정 화면**
```typescript
// src/screens/PermissionsScreen.tsx
export function PermissionsScreen() {
  const permissions = [
    {
      name: '알림',
      status: 'granted',
      action: requestNotificationPermission
    },
    {
      name: '백그라운드 실행',
      status: 'enabled',
      action: enableBackgroundMode
    },
    {
      name: '배터리 최적화 무시',
      status: 'optimized',
      action: requestBatteryOptimization
    }
  ];
  
  return (
    <div className="permissions">
      {permissions.map(perm => (
        <PermissionCard key={perm.name} {...perm} />
      ))}
    </div>
  );
}
```

---

## 📊 성능 최적화

### 앱 크기 최적화
```bash
# 미사용 라이브러리 제거
npm uninstall @reduxjs/toolkit react-redux firebase

# 빌드 최적화
npm run build -- --optimization

# Proguard 활성화 (Android)
# android/app/build.gradle
minifyEnabled true
shrinkResources true
```

**목표 크기**:
- Android: < 15MB
- iOS: < 20MB

### 배터리 최적화
```typescript
// 알람 체크 간격 조정
- 1분마다 체크 (웹) → 알림 시스템에 위임 (앱)
- 불필요한 백그라운드 작업 최소화
```

---

## 🎯 출시 체크리스트

### 기술적 요구사항
- [ ] Android minSdkVersion 23 (Android 6.0+)
- [ ] iOS Deployment Target 13.0+
- [ ] 백그라운드 알람 100% 작동
- [ ] 크래시 없음
- [ ] 메모리 누수 없음
- [ ] 배터리 효율 최적화

### 스토어 요구사항
- [ ] 앱 아이콘 (모든 크기)
- [ ] 스플래시 스크린
- [ ] 스크린샷 (5-8장)
- [ ] 앱 설명 (한국어, 영어)
- [ ] 개인정보 처리방침 URL
- [ ] 지원 URL
- [ ] 연령 등급 확인

### 법적 요구사항
- [ ] 개인정보 처리방침
- [ ] 이용 약관
- [ ] 오픈소스 라이선스 고지
- [ ] 권한 사용 설명

---

## 💰 최종 비용 요약

### 직접 개발 시
| 항목 | 비용 |
|------|------|
| 개발 비용 | 무료 (본인 개발) |
| Apple Developer | 13만원/년 |
| Google Play | 3.3만원 (일회성) |
| 앱 아이콘 디자인 | 5-10만원 (선택) |
| **총 비용** | **16-26만원** |

### 외주 개발 시
| 항목 | 비용 |
|------|------|
| 개발 비용 | 300-500만원 |
| 앱스토어 계정 | 16만원 |
| 디자인 | 포함 |
| **총 비용** | **320-520만원** |

---

## 🎉 최종 요약

### Capacitor로 네이티브 앱 개발

**개발 기간**: 2주 (10-14일)

**일정 요약**:
- Day 1-2: 환경 설정 및 플랫폼 추가
- Day 3-5: 플러그인 통합 및 알람 구현
- Day 6-8: 테스트 및 버그 수정
- Day 9-10: 앱스토어 배포 준비
- Day 11-12: 앱스토어 제출
- Day 13-14: 예비일

**비용**: 16-26만원 (직접 개발)

**코드 재사용**: 95%

**백그라운드 알람**: ✅ 완벽 지원

**플랫폼**: iOS + Android

---

## 🚀 시작 명령어

```bash
cd alarm-app

# Capacitor 추가
npm install @capacitor/core @capacitor/cli
npx cap init "ReadyGo" "com.readygo.alarmapp"

# 플러그인 설치
npm install @capacitor/local-notifications @capacitor/app @capacitor/storage
npm install capacitor-plugin-background-mode

# 플랫폼 추가
npx cap add android
npx cap add ios

# 빌드 및 실행
npm run build
npx cap sync
npx cap open android
```

---

**이 문서대로 진행하시면 2주 후 앱스토어에 ReadyGo 앱이 등록됩니다!** 🎊

**다음 문서**: `11_react_native_implementation.md` (대안)

