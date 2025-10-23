# 빠른 시작 가이드

## 🚀 개발 서버 실행 방법

### 방법 1: 배치 파일 사용 (가장 쉬움)
1. `start-server.bat` 파일을 더블클릭
2. 브라우저가 자동으로 열립니다
3. 또는 수동으로 http://localhost:3000 을 엽니다

### 방법 2: 명령 프롬프트/PowerShell 사용
```bash
cd alarm-app
npm start
```

### 방법 3: VS Code 터미널 사용
1. VS Code에서 터미널 열기 (Ctrl + `)
2. 다음 명령어 실행:
```bash
cd alarm-app
npm start
```

---

## ⚠️ 문제 해결

### 포트 3000이 이미 사용 중인 경우
다른 앱이 3000 포트를 사용 중일 수 있습니다.

**해결 방법 1**: 기존 프로세스 종료
- Windows: 작업 관리자에서 Node.js 프로세스 종료

**해결 방법 2**: 다른 포트 사용
```bash
# Linux/Mac
PORT=3001 npm start

# Windows (PowerShell)
$env:PORT=3001; npm start

# Windows (CMD)
set PORT=3001 && npm start
```

### 서버가 시작되지 않는 경우
1. Node.js 버전 확인
```bash
node --version
```
최소 버전: v16 이상

2. 의존성 재설치
```bash
cd alarm-app
rm -rf node_modules package-lock.json
npm install
npm start
```

### 브라우저가 자동으로 열리지 않는 경우
수동으로 http://localhost:3000 을 브라우저에 입력하세요.

---

## ✅ 서버가 정상 실행되면

터미널에 다음과 같은 메시지가 표시됩니다:
```
Compiled successfully!

You can now view alarm-app in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.

webpack compiled with 0 warnings
```

---

## 🎯 첫 알람 만들기

1. **알람 추가** 버튼 클릭
2. 제목 입력 (예: "학교 가기")
3. 도착 시간 설정 (예: 오전 8시)
4. 준비 시간 선택 (예: 45분)
5. 이동 시간 선택 (예: 30분)
6. **알람 추가** 버튼 클릭

완료! 이제 계산된 시간에 알림을 받게 됩니다!

---

## 📱 브라우저 알림 권한

앱을 처음 실행하면 알림 권한을 요청합니다.
**반드시 "허용"을 클릭**해주세요!

알림을 허용하지 않으면:
- 브라우저 설정 → 사이트 설정 → 알림
- localhost:3000 찾아서 알림 허용

---

## 💡 개발 팁

### 자동 새로고침
코드를 수정하고 저장하면 브라우저가 자동으로 새로고침됩니다.

### 개발자 도구
- F12 또는 Ctrl+Shift+I
- 콘솔에서 에러 확인 가능

### 서버 중지
터미널에서 **Ctrl + C** 누르기

---

## 🆘 추가 도움이 필요하신가요?

- 전체 문서: `docs/` 폴더 참고
- 사용자 가이드: `docs/04_user_guide.md`
- 배포 가이드: `docs/05_deployment_guide.md`

**즐거운 개발되세요!** 🚀

