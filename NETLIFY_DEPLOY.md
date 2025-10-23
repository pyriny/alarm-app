# Netlify 배포 가이드

## 🚀 ReadyGo를 Netlify에 배포하기

Netlify는 무료로 사용할 수 있는 강력한 호스팅 플랫폼입니다!

---

## 🎯 배포 방법 (3가지)

### 방법 1: 드래그 앤 드롭 (가장 쉬움!) ⭐

#### 단계별 가이드

**1단계: 프로젝트 빌드**
```bash
cd alarm-app
npm run build
```

또는 배치 파일:
```bash
deploy-to-netlify.bat
```

**2단계: Netlify Drop 사용**
1. https://app.netlify.com/drop 방문
2. `build` 폴더를 드래그 앤 드롭
3. 완료! 🎉

**배포 URL**: `https://random-name.netlify.app`

**3단계: 사이트 이름 변경 (선택)**
1. Site settings → Site details
2. "Change site name" 클릭
3. 원하는 이름 입력: `readygo-alarm-app`
4. Save

**최종 URL**: `https://readygo-alarm-app.netlify.app`

---

### 방법 2: Netlify CLI (자동화)

#### 설치 및 설정

**1단계: Netlify CLI 설치**
```bash
npm install -g netlify-cli
```

**2단계: 로그인**
```bash
netlify login
```
→ 브라우저가 열리면 "Authorize" 클릭

**3단계: 프로젝트 빌드**
```bash
npm run build
```

**4단계: 배포**
```bash
# 프로덕션 배포
netlify deploy --prod --dir=build
```

**화면 안내**:
1. Create & configure a new site? **Y**
2. Team 선택
3. Site name: `readygo-alarm-app`
4. 배포 진행...
5. 완료! URL 표시됨

---

### 방법 3: GitHub 연동 (자동 재배포)

#### 설정 가이드

**1단계: GitHub에 코드 푸시**
```bash
cd alarm-app

git add .
git commit -m "ReadyGo v1.0 완성"
git remote add origin https://github.com/YOUR_USERNAME/readygo-alarm-app.git
git push -u origin main
```

**2단계: Netlify에서 사이트 생성**
1. https://app.netlify.com 로그인
2. "Add new site" → "Import an existing project" 클릭
3. "Deploy with GitHub" 선택
4. 저장소 선택: `readygo-alarm-app`
5. 빌드 설정 확인:
   ```
   Build command: npm run build
   Publish directory: build
   ```
6. "Deploy site" 클릭

**완료!** 🎉

**이제 GitHub에 푸시하면 자동으로 재배포됩니다!**

---

## ⚙️ 설정 파일

### netlify.toml (이미 생성됨!)

✅ 빌드 설정  
✅ 리다이렉트 설정 (SPA 지원)  
✅ 헤더 설정 (캐싱)  
✅ 환경 변수  

### public/_redirects (이미 생성됨!)

✅ SPA 라우팅 지원  
✅ 모든 경로 → index.html  

---

## 🎨 Netlify 기능 활용

### 환경 변수 설정
```
Site settings → Environment variables → Add a variable

예:
REACT_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=production
```

### 커스텀 도메인
```
Site settings → Domain management → Add custom domain

예:
readygo.app
www.readygo.app
```

**무료 SSL 자동 제공!** 🔒

### 폼 처리
```
Netlify Forms를 사용하면 서버 없이 폼 처리 가능
(연락처, 피드백 등)
```

### 분석
```
Analytics → Enable analytics
방문자 통계, 성능 모니터링
```

---

## 🔄 업데이트 배포

### Git 연동 시 (자동)
```bash
# 코드 수정 후
git add .
git commit -m "기능 개선"
git push

# Netlify가 자동으로 재배포!
```

### 수동 배포 시
```bash
npm run build
netlify deploy --prod --dir=build
```

### 드래그 앤 드롭 시
```bash
npm run build
# build 폴더를 다시 드래그 앤 드롭
```

---

## 📊 배포 확인

### 배포 상태 확인
```
Netlify 대시보드 → Deploys
- Published: 성공 ✅
- Failed: 실패 ❌
- Building: 진행 중 🔄
```

### 로그 확인
```
Deploy details → Deploy log
빌드 과정 및 에러 확인
```

---

## 🆘 트러블슈팅

### 문제: 빌드 실패
**해결**:
```bash
# 로컬에서 빌드 테스트
npm run build

# 성공하면 다시 배포
```

### 문제: 404 에러
**해결**:
- `netlify.toml` 확인
- `_redirects` 파일 확인
- 빌드 디렉토리 확인 (`build`)

### 문제: 환경 변수 인식 안 됨
**해결**:
```
Site settings → Environment variables
REACT_APP_ 접두사 확인
```

### 문제: 느린 로딩
**해결**:
```
Asset optimization → Enable
- Bundle CSS
- Minify CSS
- Minify JS
- Compress images
```

---

## 💡 Netlify 장점

### 무료 플랜
- ✅ 100GB 대역폭/월
- ✅ 무제한 사이트
- ✅ HTTPS 자동
- ✅ 글로벌 CDN
- ✅ 자동 빌드

### 편의 기능
- ✅ 드래그 앤 드롭 배포
- ✅ GitHub 자동 배포
- ✅ 브랜치 프리뷰
- ✅ 폼 처리
- ✅ 서버리스 함수

### 성능
- ✅ 빠른 CDN
- ✅ 자동 최적화
- ✅ HTTP/2
- ✅ Brotli 압축

---

## 🎯 권장 워크플로우

### 개발 단계
```
로컬 개발 → npm start
```

### 테스트 단계
```
npm run build → 로컬에서 테스트
```

### 배포 단계
```
Git 푸시 → Netlify 자동 배포
```

---

## 📋 체크리스트

### 배포 전
- [x] netlify.toml 생성 ✅
- [x] _redirects 생성 ✅
- [x] npm run build 성공 ✅
- [ ] 기능 테스트 완료
- [ ] 문서 최종 확인

### Netlify 설정
- [ ] Netlify 계정 생성/로그인
- [ ] 사이트 생성
- [ ] 빌드 설정 확인
- [ ] 배포 실행

### 배포 후
- [ ] 배포 URL 접속
- [ ] 기능 테스트
- [ ] PWA 설치 테스트
- [ ] 모바일 테스트

---

## 🌟 빠른 시작

### 가장 빠른 방법 (5분)
```bash
# 1. 빌드
cd alarm-app
npm run build

# 2. 드래그 앤 드롭
# https://app.netlify.com/drop
# build 폴더 드래그

# 완료!
```

### CLI 방법 (10분)
```bash
# 1. 설치 (한 번만)
npm install -g netlify-cli

# 2. 로그인
netlify login

# 3. 빌드 & 배포
npm run build
netlify deploy --prod --dir=build
```

### Git 연동 (15분, 이후 자동)
```bash
# 1. GitHub 푸시
git add .
git commit -m "Netlify 배포"
git push

# 2. Netlify에서 Git 연동
# app.netlify.com → New site → GitHub
```

---

## 🎉 배포 완료!

배포 후 받게 되는 것:
- ✅ **배포 URL**: `https://readygo-alarm-app.netlify.app`
- ✅ **무료 HTTPS**: 자동 SSL 인증서
- ✅ **글로벌 CDN**: 전 세계 빠른 접속
- ✅ **자동 재배포**: Git 푸시 시 (연동한 경우)

---

## 📞 다음 단계

### 지금 실행할 명령어:

```bash
cd alarm-app

# 옵션 A: 드래그 앤 드롭
npm run build
# → build 폴더를 https://app.netlify.com/drop 에 드롭

# 옵션 B: CLI
npm install -g netlify-cli
netlify login
npm run build
netlify deploy --prod --dir=build

# 옵션 C: Git 연동
git add .
git commit -m "Netlify 배포 설정"
git push
# → Netlify에서 저장소 연결
```

---

## 🌐 배포 URL

**배포 완료 후**:
```
https://readygo-alarm-app.netlify.app
```

또는 커스텀 도메인:
```
https://readygo.app
```

---

## 💚 Netlify vs Vercel

| 기능 | Netlify | Vercel |
|------|---------|--------|
| 무료 플랜 | ✅ 넉넉함 | ✅ 넉넉함 |
| 드래그 앤 드롭 | ✅ 지원 | ❌ 없음 |
| Git 자동 배포 | ✅ | ✅ |
| 폼 처리 | ✅ 내장 | ❌ 별도 |
| 난이도 | ⭐⭐ 쉬움 | ⭐⭐ 쉬움 |

**추천**: 
- 드래그 앤 드롭 원하면 → **Netlify**
- 가장 빠른 배포 원하면 → **Vercel**

---

## 🎊 완료!

**ReadyGo가 Netlify 배포 준비 완료!**

파일 준비됨:
- ✅ `netlify.toml` - 빌드 설정
- ✅ `public/_redirects` - 라우팅
- ✅ `deploy-to-netlify.bat` - 배포 스크립트

**이제 배포하시면 됩니다!** 🚀

---

**Happy deploying!** 💚

