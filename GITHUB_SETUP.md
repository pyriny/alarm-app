# GitHub 설정 및 배포 가이드

## 🎯 빠른 시작

### 방법 1: 배치 파일 사용 (Windows)
1. `deploy-to-github.bat` 더블클릭
2. 화면 안내 따라하기

### 방법 2: 수동 실행
아래 명령어들을 순서대로 실행하세요.

---

## 📋 Step-by-Step 가이드

### Step 1: GitHub 저장소 생성

1. **GitHub 웹사이트 방문**
   - https://github.com/new

2. **저장소 정보 입력**
   ```
   Repository name: readygo-alarm-app
   Description: 미리 준비하고, 늦지 않는 스마트 알람 앱
   Public (체크)
   
   ⚠️ 다음 항목은 체크하지 마세요:
   ❌ Add a README file
   ❌ Add .gitignore
   ❌ Choose a license
   ```

3. **Create repository 클릭**

4. **저장소 URL 복사**
   - 예: `https://github.com/YOUR_USERNAME/readygo-alarm-app.git`

---

### Step 2: 로컬 Git 커밋

터미널 또는 PowerShell에서:

```bash
# alarm-app 폴더로 이동
cd alarm-app

# 모든 파일 추가
git add .

# 커밋 생성
git commit -m "Initial commit: ReadyGo v1.0

✨ Features:
- 5개 페르소나 기반 설계
- 반응형 PWA 웹 앱
- 타임라인 뷰
- 템플릿 기반 빠른 등록
- 알람 소리 및 팝업
- 시간 직접 입력 모드

📚 Documentation:
- 페르소나 분석
- 기획 문서
- 개발 문서
- 사용자 가이드
- 배포 가이드
"
```

---

### Step 3: GitHub 원격 저장소 연결

```bash
# 원격 저장소 추가
# ⚠️ YOUR_USERNAME을 실제 GitHub 사용자명으로 변경!
git remote add origin https://github.com/YOUR_USERNAME/readygo-alarm-app.git

# 브랜치 이름 확인/변경
git branch -M main

# GitHub에 푸시
git push -u origin main
```

**예시**:
```bash
# 사용자명이 "johndoe"인 경우:
git remote add origin https://github.com/johndoe/readygo-alarm-app.git
git push -u origin main
```

---

### Step 4: 배포 플랫폼 선택

#### 옵션 A: Vercel (가장 쉬움 ⭐)

```bash
# Vercel CLI 설치 (한 번만)
npm install -g vercel

# 배포
vercel

# 또는 npx 사용 (설치 없이)
npx vercel
```

**화면 안내 따라하기**:
1. "Set up and deploy"? **Y**
2. Account 선택 (GitHub 계정)
3. Link to existing project? **N**
4. Project name? **readygo-alarm-app**
5. Directory? **./** (엔터)
6. Override settings? **N**

**완료!** 🎉
- Production URL: `https://readygo-alarm-app.vercel.app`

#### 옵션 B: Netlify

```bash
# 1. 빌드
npm run build

# 2. Netlify CLI 설치
npm install -g netlify-cli

# 3. 로그인
netlify login

# 4. 배포
netlify deploy --prod --dir=build
```

#### 옵션 C: GitHub Pages

```bash
# 1. gh-pages 설치
npm install --save-dev gh-pages

# 2. package.json에 추가:
#    "homepage": "https://YOUR_USERNAME.github.io/readygo-alarm-app",
#    "scripts": {
#      "predeploy": "npm run build",
#      "deploy": "gh-pages -d build"
#    }

# 3. 배포
npm run deploy

# 4. GitHub 저장소 → Settings → Pages
#    Source: gh-pages branch 선택
```

---

## 🔄 지속적 배포 (CI/CD)

### GitHub Actions (자동 배포)

✅ 이미 설정 완료! (`.github/workflows/deploy.yml`)

**작동 방식**:
```
코드 수정 → Git 푸시 → 자동 빌드 → GitHub Pages 배포
```

**확인**:
1. GitHub 저장소 → "Actions" 탭
2. 워크플로우 실행 확인
3. ✅ 초록색 = 성공

---

## 📊 배포 URL 확인

배포 완료 후 URL:

```
Vercel:
https://readygo-alarm-app.vercel.app

Netlify:
https://readygo-alarm-app.netlify.app

GitHub Pages:
https://YOUR_USERNAME.github.io/readygo-alarm-app
```

---

## 🔐 환경 변수 (선택)

필요한 경우:

### Vercel
```bash
vercel env add
```

### Netlify
```bash
netlify env:set KEY value
```

---

## 📱 배포 후 테스트

### 1. 기본 기능
- [ ] 페이지 로딩
- [ ] 알람 추가
- [ ] 알람 삭제
- [ ] 알림 권한

### 2. PWA 기능
- [ ] 오프라인 작동
- [ ] 홈 화면 추가 가능
- [ ] 알림 작동

### 3. 반응형
- [ ] 모바일 (< 768px)
- [ ] 태블릿 (768-1023px)
- [ ] 데스크톱 (≥ 1024px)

---

## 🆘 문제 해결

### 문제: git push 실패
```bash
# 원격 저장소 확인
git remote -v

# 없으면 다시 추가
git remote add origin https://github.com/YOUR_USERNAME/readygo-alarm-app.git

# 푸시
git push -u origin main
```

### 문제: 인증 오류
```bash
# GitHub Personal Access Token 생성:
# Settings → Developer settings → Personal access tokens
# → Tokens (classic) → Generate new token
# 
# 권한: repo (모두 체크)
# 
# 생성된 토큰을 비밀번호로 사용
```

### 문제: 빌드 실패
```bash
# 로컬 빌드 테스트
npm run build

# 성공하면 다시 푸시
```

---

## 🌟 배포 성공 확인

1. ✅ GitHub 저장소에 코드 올라감
2. ✅ 배포 URL 접속 가능
3. ✅ 알람 기능 정상 작동
4. ✅ 모바일에서도 작동

---

## 📞 추가 도움말

- GitHub 문서: https://docs.github.com
- Vercel 문서: https://vercel.com/docs
- Netlify 문서: https://docs.netlify.com

---

**성공적인 배포를 응원합니다!** 🚀

문제가 있으면 `TROUBLESHOOTING.md`를 참고하세요!

