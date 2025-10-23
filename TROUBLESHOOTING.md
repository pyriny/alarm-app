# 문제 해결 가이드 (Troubleshooting)

## ✅ 해결된 문제들

### 1. Tailwind CSS PostCSS 플러그인 오류

#### 에러 메시지
```
Error: It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin. 
The PostCSS plugin has moved to a separate package...
```

#### 원인
- Tailwind CSS 4.x (4.1.15)가 설치됨
- Create React App과 호환되지 않는 버전
- PostCSS 플러그인 구조 변경

#### 해결 방법
Tailwind CSS 3.x로 다운그레이드:
```bash
cd alarm-app
npm uninstall tailwindcss autoprefixer postcss
npm install -D tailwindcss@3.4.1 postcss@8.4.33 autoprefixer@10.4.17
```

그리고 `postcss.config.js` 파일 생성:
```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

#### 결과
✅ 해결 완료! 서버가 정상적으로 실행됩니다.

---

### 2. date-fns locale import 오류

#### 원인
- date-fns 4.x에서 locale import 방식 변경

#### 해결 방법
locale import 제거:
```typescript
// 이전
import { ko } from 'date-fns/locale';
format(date, 'HH:mm', { locale: ko })

// 수정 후
format(date, 'HH:mm')
```

---

### 3. 포트 3000 사용 중 오류

#### 에러 메시지
```
Something is already running on port 3000.
```

#### 해결 방법

**Windows:**
```bash
# 1. 포트 사용 프로세스 찾기
netstat -ano | findstr :3000

# 2. 프로세스 종료 (PID는 위에서 확인)
taskkill /PID [PID번호] /F

# 3. 서버 재시작
npm start
```

**다른 포트 사용:**
```bash
# PowerShell
$env:PORT=3001; npm start

# CMD
set PORT=3001 && npm start

# Linux/Mac
PORT=3001 npm start
```

---

### 4. ESLint 경고 (사용하지 않는 import)

#### 경고 메시지
```
'addMinutes' is defined but never used
'isAfter' is defined but never used
```

#### 해결 방법
사용하지 않는 import 제거:
```typescript
// 이전
import { subMinutes, addMinutes, isSameDay, isAfter, isBefore } from 'date-fns';

// 수정 후
import { subMinutes, isSameDay, isBefore } from 'date-fns';
```

---

## 🚀 서버 실행 확인

정상적으로 실행되면 다음 메시지가 표시됩니다:

```
Compiled successfully!

You can now view alarm-app in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.

webpack compiled successfully
```

브라우저가 자동으로 열리지 않으면 **http://localhost:3000** 을 수동으로 입력하세요!

---

## 📋 일반적인 문제들

### Node 버전 문제
```bash
node --version
```
최소 요구사항: **Node.js 16 이상**

업그레이드 필요 시: https://nodejs.org

---

### npm install 오류
```bash
# node_modules 삭제 후 재설치
cd alarm-app
rm -rf node_modules package-lock.json
npm install
```

---

### 캐시 문제
```bash
# npm 캐시 정리
npm cache clean --force

# 재설치
rm -rf node_modules package-lock.json
npm install
```

---

### 브라우저 알림이 작동하지 않음
1. HTTPS 사용 확인 (localhost는 예외)
2. 브라우저 설정 → 사이트 설정 → 알림 → localhost 허용
3. 브라우저 재시작

---

### 데이터가 사라짐
- LocalStorage를 사용하므로 브라우저 데이터 삭제 시 알람도 삭제됨
- 브라우저 시크릿 모드에서는 데이터가 저장되지 않음
- 중요한 알람은 별도로 메모 권장

---

## 🆘 여전히 문제가 있나요?

### 1단계: 의존성 재설치
```bash
cd alarm-app
rm -rf node_modules package-lock.json
npm install
npm start
```

### 2단계: 포트 변경
```bash
$env:PORT=3001; npm start
```

### 3단계: 개발자 도구 확인
브라우저에서 F12 → Console 탭에서 에러 확인

### 4단계: GitHub Issues
해결되지 않으면 이슈 등록:
- 에러 메시지 복사
- 실행 환경 (OS, Node 버전)
- 재현 단계

---

## 📚 참고 문서

- [빠른 시작 가이드](./QUICK_START.md)
- [사용자 가이드](./docs/04_user_guide.md)
- [배포 가이드](./docs/05_deployment_guide.md)

---

**문제가 해결되셨기를 바랍니다!** 💚

Happy coding! 🚀

