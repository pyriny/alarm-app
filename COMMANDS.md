# 명령어 모음

## 🚀 개발 명령어

### 서버 시작
```bash
cd alarm-app
npm start
```

또는 배치 파일:
```bash
start-server.bat
```

### 빌드
```bash
npm run build
```

### 테스트
```bash
npm test
```

---

## 📦 Git 명령어

### 현재 상태 확인
```bash
git status
```

### 파일 추가
```bash
# 모든 파일
git add .

# 특정 파일
git add src/App.tsx
```

### 커밋
```bash
git commit -m "커밋 메시지"
```

### 푸시
```bash
# 처음
git push -u origin main

# 이후
git push
```

### 히스토리 확인
```bash
git log --oneline
```

---

## 🌐 배포 명령어

### Vercel
```bash
# 설치
npm install -g vercel

# 로그인
vercel login

# 배포
vercel

# 프로덕션
vercel --prod
```

### Netlify
```bash
# 설치
npm install -g netlify-cli

# 로그인
netlify login

# 배포
netlify deploy --prod --dir=build
```

### GitHub Pages
```bash
# gh-pages 설치
npm install --save-dev gh-pages

# 배포
npm run deploy
```

---

## 🔧 유지보수 명령어

### 의존성 업데이트
```bash
# 전체 확인
npm outdated

# 업데이트
npm update

# 특정 패키지
npm install react@latest
```

### 캐시 정리
```bash
npm cache clean --force
```

### 재설치
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 🐛 디버깅 명령어

### 포트 확인
```bash
# Windows
netstat -ano | findstr :3000

# 프로세스 종료
taskkill /PID [PID번호] /F
```

### 로그 확인
```bash
# 개발 서버 로그는 터미널에 자동 표시
npm start
```

---

## 📊 분석 명령어

### 번들 크기 분석
```bash
npm run build

# Windows
explorer build

# 크기 확인
dir build\static\js /s
```

### 성능 측정
```bash
# Lighthouse (Chrome DevTools 사용)
# F12 → Lighthouse → Generate report
```

---

## 🎯 빠른 참조

### 첫 배포
```bash
cd alarm-app
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/readygo-alarm-app.git
git push -u origin main
npx vercel
```

### 업데이트 배포
```bash
git add .
git commit -m "업데이트 내용"
git push
# Vercel/Netlify는 자동 재배포됨
```

### 긴급 수정
```bash
# 코드 수정
git add .
git commit -m "hotfix: 버그 수정"
git push
```

---

## 💡 유용한 Git 명령어

### 브랜치 작업
```bash
# 새 브랜치 생성
git checkout -b feature/new-feature

# 브랜치 확인
git branch

# 브랜치 전환
git checkout main

# 병합
git merge feature/new-feature
```

### 실수 복구
```bash
# 마지막 커밋 취소 (파일 유지)
git reset --soft HEAD^

# 파일 복원
git restore src/App.tsx

# 모든 변경사항 취소
git restore .
```

---

## 🎉 완료!

이제 모든 명령어를 알았습니다!

**자주 사용하는 명령어**:
- `npm start` - 개발 서버
- `git add .` - 파일 추가
- `git commit -m "메시지"` - 커밋
- `git push` - 푸시
- `npx vercel` - 배포

**Happy coding!** 🚀

