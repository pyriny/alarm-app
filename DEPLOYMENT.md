# ReadyGo 배포 가이드

## 🚀 Git & GitHub 배포

---

## 1단계: GitHub 저장소 생성

### 1.1 GitHub에서 새 저장소 만들기
1. https://github.com 로그인
2. 우측 상단 "+" → "New repository" 클릭
3. 저장소 정보 입력:
   - **Repository name**: `readygo-alarm-app`
   - **Description**: `미리 준비하고, 늦지 않는 스마트 알람 앱`
   - **Public** 선택 (무료 배포)
   - ⚠️ **README, .gitignore 체크하지 않음** (이미 있음)
4. "Create repository" 클릭

---

## 2단계: 로컬 Git 설정 (이미 완료!)

✅ Git 저장소 초기화 완료  
✅ .gitignore 파일 생성 완료  
✅ GitHub Actions 워크플로우 생성 완료  

---

## 3단계: Git 커밋 및 푸시

### 3.1 파일 추가 및 커밋
```bash
cd alarm-app

# 모든 파일 추가
git add .

# 초기 커밋
git commit -m "Initial commit: ReadyGo 알람 앱 완성

- 5개 페르소나 기반 설계
- 반응형 웹 앱 (PWA)
- 알람 CRUD 기능
- 타임라인 뷰
- 템플릿 기반 빠른 등록
- 알림 시스템 (소리 + 팝업)
"
```

### 3.2 GitHub 저장소 연결
```bash
# 원격 저장소 추가 (YOUR_USERNAME을 실제 GitHub 사용자명으로 변경)
git remote add origin https://github.com/YOUR_USERNAME/readygo-alarm-app.git

# 기본 브랜치 확인/설정
git branch -M main

# GitHub에 푸시
git push -u origin main
```

---

## 4단계: 배포 방법 선택

### 옵션 A: Vercel 배포 (추천 ⭐)

#### 장점
- ✅ 완전 무료
- ✅ 자동 HTTPS
- ✅ 글로벌 CDN
- ✅ Git 푸시하면 자동 재배포
- ✅ 설정 최소화

#### 배포 방법
1. https://vercel.com 방문
2. "Sign Up" → GitHub 계정으로 로그인
3. "New Project" 클릭
4. GitHub 저장소 선택: `readygo-alarm-app`
5. 프로젝트 설정:
   ```
   Framework Preset: Create React App
   Root Directory: ./
   Build Command: npm run build
   Output Directory: build
   ```
6. "Deploy" 클릭
7. 완료! 🎉

**배포 URL**: `https://readygo-alarm-app.vercel.app`

---

### 옵션 B: Netlify 배포

#### 장점
- ✅ 무료
- ✅ 드래그 앤 드롭 지원
- ✅ 간단한 설정

#### 배포 방법

**방법 1: Git 연동**
1. https://netlify.com 방문
2. "Sign Up" → GitHub 계정으로 로그인
3. "New site from Git" 클릭
4. GitHub 저장소 선택
5. 빌드 설정:
   ```
   Build command: npm run build
   Publish directory: build
   ```
6. "Deploy site" 클릭

**방법 2: 수동 배포**
```bash
# 빌드
npm run build

# Netlify CLI 설치
npm install -g netlify-cli

# 로그인
netlify login

# 배포
netlify deploy --prod --dir=build
```

---

### 옵션 C: GitHub Pages 배포

#### 패키지 설치
```bash
npm install --save-dev gh-pages
```

#### package.json 수정
```json
{
  "homepage": "https://YOUR_USERNAME.github.io/readygo-alarm-app",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

#### 배포
```bash
npm run deploy
```

#### GitHub 설정
1. GitHub 저장소 → Settings
2. Pages 메뉴
3. Source: `gh-pages` branch 선택
4. Save

**배포 URL**: `https://YOUR_USERNAME.github.io/readygo-alarm-app`

---

## 5단계: 자동 배포 설정 (GitHub Actions)

✅ 이미 `.github/workflows/deploy.yml` 파일이 생성되어 있습니다!

### 작동 방식
```
main 브랜치에 푸시 → 자동 빌드 → GitHub Pages 배포
```

### 확인 방법
1. GitHub 저장소 → Actions 탭
2. 워크플로우 실행 상태 확인
3. 초록색 체크 마크면 성공!

---

## 🔧 배포 전 체크리스트

### 필수 확인 사항
- [ ] `npm run build` 성공 확인
- [ ] 빌드된 파일 테스트 (`build` 폴더)
- [ ] 린터 에러 없음
- [ ] README.md 작성 완료
- [ ] .gitignore 설정 완료
- [ ] package.json 정보 확인

### 선택 확인 사항
- [ ] 환경 변수 설정 (필요 시)
- [ ] 커스텀 도메인 준비 (선택)
- [ ] 분석 도구 설정 (Google Analytics 등)

---

## 🌐 커스텀 도메인 연결 (선택)

### 도메인 구입 후
1. DNS 설정:
   ```
   Type: CNAME
   Name: www
   Value: readygo-alarm-app.vercel.app
   ```

2. Vercel/Netlify 대시보드에서:
   - Settings → Domains
   - "Add Domain" → 도메인 입력
   - DNS 확인 대기

---

## 📊 배포 후 할 일

### 1. 배포 URL 확인
```
Vercel: https://readygo-alarm-app.vercel.app
Netlify: https://readygo-alarm-app.netlify.app
GitHub Pages: https://YOUR_USERNAME.github.io/readygo-alarm-app
```

### 2. 테스트
- [ ] HTTPS 작동 확인
- [ ] 알람 추가/삭제 테스트
- [ ] 알림 권한 요청 확인
- [ ] 모바일 반응형 확인
- [ ] PWA 설치 가능 확인

### 3. 성능 측정
```bash
# Lighthouse 점수 확인
Chrome DevTools → Lighthouse → Generate report
```

목표 점수:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+
- PWA: 100

---

## 🔄 업데이트 배포

### 코드 수정 후
```bash
cd alarm-app

# 변경사항 확인
git status

# 파일 추가
git add .

# 커밋
git commit -m "기능 개선: 템플릿 및 빠른 시간 선택 추가"

# 푸시
git push origin main
```

### 자동 재배포
- Vercel/Netlify: 푸시하면 **자동 재배포**
- GitHub Pages: Actions 워크플로우 실행

---

## 🆘 트러블슈팅

### 문제: 빌드 실패
```bash
# 로컬에서 빌드 테스트
npm run build

# 에러 확인 후 수정
# 다시 커밋 및 푸시
```

### 문제: 배포 URL이 안 열림
- HTTPS 확인 (http → https)
- 빌드 로그 확인
- DNS 전파 대기 (최대 24시간)

### 문제: PWA 설치 안 됨
- HTTPS 필수 (localhost 제외)
- manifest.json 확인
- Service Worker 등록 확인

---

## 📝 배포 명령어 요약

### Vercel
```bash
# 한 번만
npm install -g vercel

# 배포
vercel

# 프로덕션 배포
vercel --prod
```

### Netlify
```bash
# 한 번만
npm install -g netlify-cli

# 로그인
netlify login

# 배포
netlify deploy --prod --dir=build
```

### GitHub Pages
```bash
# 한 번만
npm install --save-dev gh-pages

# package.json에 scripts 추가 후
npm run deploy
```

---

## 🎯 권장 배포 전략

### 개발 단계
```
로컬 개발 → Git 커밋 → GitHub 푸시
```

### 프로덕션 배포
```
GitHub (코드 저장) → Vercel/Netlify (자동 배포)
```

### 이점
- ✅ 코드 버전 관리 (Git)
- ✅ 협업 가능 (GitHub)
- ✅ 자동 배포 (CI/CD)
- ✅ 무료 호스팅

---

## 🌟 배포 체크리스트

### 배포 전
- [x] Git 저장소 초기화
- [x] .gitignore 생성
- [x] GitHub Actions 설정
- [x] package.json 업데이트
- [ ] 첫 커밋 생성
- [ ] GitHub 저장소 생성
- [ ] 원격 저장소 연결
- [ ] GitHub에 푸시

### 배포 중
- [ ] 배포 플랫폼 선택 (Vercel/Netlify/GitHub Pages)
- [ ] 저장소 연결
- [ ] 빌드 설정
- [ ] 배포 실행

### 배포 후
- [ ] 배포 URL 접속 확인
- [ ] 기능 테스트
- [ ] 성능 측정
- [ ] URL 공유

---

## 📞 다음 단계

### 지금 바로 실행할 명령어:
```bash
cd alarm-app

# 1. 파일 추가
git add .

# 2. 커밋
git commit -m "Initial commit: ReadyGo 알람 앱 v1.0"

# 3. GitHub 저장소 생성 후 주소 복사

# 4. 원격 저장소 연결 (YOUR_USERNAME 변경 필요)
git remote add origin https://github.com/YOUR_USERNAME/readygo-alarm-app.git

# 5. 푸시
git push -u origin main

# 6. Vercel 배포 (가장 쉬움)
npx vercel
```

---

## 🎉 완료!

이제 ReadyGo 앱을:
- ✅ Git으로 버전 관리
- ✅ GitHub에 백업
- ✅ 전 세계에 배포

할 수 있습니다!

**행복한 배포 되세요!** 🚀

