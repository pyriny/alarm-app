# ReadyGo ⏰

**미리 준비하고, 늦지 않는 스마트 알람 앱**

## 📖 프로젝트 소개

ReadyGo는 단순히 목표 시간을 알려주는 것이 아니라, **언제 준비를 시작해야 하는지**를 알려주는 혁신적인 알람 애플리케이션입니다.

### 핵심 기능

- ⏰ **준비 시간 기반 알람**: 준비 시간과 이동 시간을 고려한 스마트 알림
- 🔔 **단계별 알림**: 준비 시작 → 출발 임박 → 출발 시간 3단계 알림
- 📅 **반복 일정 관리**: 매일, 평일, 주말 등 다양한 반복 패턴 지원
- 📊 **실시간 대시보드**: 오늘의 일정과 다음 알람을 한눈에 확인
- 📱 **반응형 PWA**: 모바일, 태블릿, 데스크톱 모두 지원
- 💾 **로컬 저장**: 데이터가 브라우저에 안전하게 저장됨

## 🎯 타겟 사용자 (페르소나)

1. **중학생** 👦 - 등교, 학원 수업에 늦지 않기
2. **고등학생** 👧 - 빡빡한 학습 스케줄 관리
3. **대학생** 👨‍🎓 - 불규칙한 강의와 팀플 일정 관리
4. **취업준비생** 💼 - 중요한 면접과 설명회 관리
5. **직장인** 👔 - 출퇴근과 회의 일정 관리

자세한 페르소나 분석은 [docs/01_persona_analysis.md](./docs/01_persona_analysis.md)를 참고하세요.

## 🚀 시작하기

### 설치

```bash
cd alarm-app
npm install
```

### 개발 서버 실행

```bash
npm start
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
```

프로덕션용 최적화된 빌드가 `build` 폴더에 생성됩니다.

## 📚 문서

- [페르소나 분석](./docs/01_persona_analysis.md) - 타겟 사용자 및 니즈 분석
- [기획 문서](./docs/02_product_specification.md) - 제품 명세 및 UI/UX 설계
- [개발 문서](./docs/03_technical_specification.md) - 기술 스택 및 아키텍처

## 🛠 기술 스택

### 프론트엔드
- **React 19** - UI 라이브러리
- **TypeScript** - 타입 안정성
- **Tailwind CSS** - 스타일링
- **date-fns** - 날짜/시간 처리

### 상태 관리
- **React Context API** - 전역 상태 관리
- **useReducer** - 복잡한 상태 로직

### PWA
- **Service Worker** - 오프라인 지원
- **Web Notifications API** - 브라우저 알림
- **LocalStorage** - 데이터 영속성

## 📱 주요 화면

### 1. 대시보드
- 전체 알람 수
- 오늘의 일정
- 다음 알람 미리보기

### 2. 알람 리스트
- 시간순 정렬된 알람 목록
- 상태별 배지 표시 (대기중, 준비, 출발, 완료)
- 빠른 활성화/비활성화 토글

### 3. 알람 추가/수정
- 직관적인 폼 인터페이스
- 준비 시간, 이동 시간, 여유 시간 설정
- 카테고리 및 중요도 설정
- 반복 패턴 선택

## 🎨 디자인 시스템

### 컬러 팔레트
- **Primary**: #667eea (보라)
- **Success**: #10b981 (그린)
- **Warning**: #f59e0b (오렌지)
- **Danger**: #ef4444 (레드)

### 반응형 브레이크포인트
- **Mobile**: < 768px
- **Tablet**: 768px ~ 1023px
- **Desktop**: ≥ 1024px

## 🔔 알림 시스템

### 알림 권한
앱을 처음 실행하면 브라우저 알림 권한을 요청합니다. 권한을 허용해야 시간에 맞춰 알림을 받을 수 있습니다.

### 알림 타이밍
1. **준비 시작 알림**: 목표 시간 - (준비 시간 + 이동 시간 + 여유 시간)
2. **출발 경고 알림**: 출발 시간 5분 전
3. **출발 알림**: 목표 시간 - (이동 시간 + 여유 시간)

### 백그라운드 알림
Service Worker를 통해 앱이 닫혀있어도 알림을 받을 수 있습니다 (브라우저 지원 시).

## 💡 사용 예시

### 학교 가기 알람 설정

1. **도착 시간**: 오전 8시
2. **준비 시간**: 45분 (씻기, 식사, 옷 입기)
3. **이동 시간**: 30분 (집에서 학교까지)
4. **여유 시간**: 10분 (여유있게)

→ **알림 시간**: 오전 6시 35분에 준비 시작 알림!

### 면접 일정 설정

1. **도착 시간**: 오후 2시
2. **준비 시간**: 1시간 (정장 준비, 서류 확인)
3. **이동 시간**: 1시간 (집에서 면접 장소까지)
4. **여유 시간**: 30분 (일찍 도착)

→ **알림 시간**: 오전 11시 30분에 준비 시작!

## 🔒 개인정보 보호

- 모든 데이터는 사용자의 브라우저 LocalStorage에 저장됩니다
- 외부 서버로 데이터가 전송되지 않습니다
- 개인정보를 수집하거나 추적하지 않습니다

## 🌐 브라우저 지원

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Samsung Internet 14+

## 🤝 기여하기

버그 리포트, 기능 제안, Pull Request 환영합니다!

## 🚀 배포하기

### Netlify 배포 (추천 ⭐)

#### 방법 1: 드래그 앤 드롭 (가장 쉬움)
```bash
# 1. 빌드
npm run build

# 2. 드래그 앤 드롭
# https://app.netlify.com/drop
# build 폴더를 드래그
```

#### 방법 2: CLI
```bash
# 설치
npm install -g netlify-cli

# 로그인
netlify login

# 배포
npm run build
netlify deploy --prod --dir=build
```

#### 방법 3: GitHub 연동
```bash
# 1. GitHub 푸시
git add .
git commit -m "Initial commit"
git push

# 2. Netlify에서 저장소 연결
# https://app.netlify.com → New site from Git
```

### Vercel 배포
```bash
npx vercel
```

### GitHub Pages 배포
```bash
npm run deploy
```

자세한 배포 가이드는 [NETLIFY_DEPLOY.md](./NETLIFY_DEPLOY.md)를 참고하세요.

---

## 📄 라이선스

MIT License

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 등록해주세요.

---

## 🎁 배포 스크립트

편리한 배포를 위한 스크립트 제공:
- `deploy-to-netlify.bat` - Netlify 배포 (Windows)
- `deploy-to-github.bat` - GitHub 푸시
- `start-server.bat` - 개발 서버 시작

---

**ReadyGo와 함께 늦지 않는 하루를 시작하세요!** ⏰✨

**배포 URL**: Coming soon! 🚀
