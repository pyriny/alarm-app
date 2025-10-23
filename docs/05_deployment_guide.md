# 배포 가이드

## 🚀 배포 방법

ReadyGo는 정적 웹사이트이므로 다양한 호스팅 서비스에 쉽게 배포할 수 있습니다.

---

## 1. Vercel 배포 (추천) ⭐

### 장점
- 무료 호스팅
- 자동 HTTPS
- 글로벌 CDN
- 자동 배포 (Git 연동)
- PWA 완벽 지원

### 배포 단계

#### 1.1 Vercel 계정 생성
[vercel.com](https://vercel.com) 방문하여 GitHub 계정으로 로그인

#### 1.2 프로젝트 import
```bash
# GitHub에 코드 푸시
git add .
git commit -m "Initial commit"
git push origin main
```

Vercel 대시보드에서:
1. "New Project" 클릭
2. GitHub 저장소 선택
3. 프로젝트 설정:
   - Framework Preset: Create React App
   - Root Directory: alarm-app
   - Build Command: `npm run build`
   - Output Directory: `build`
4. "Deploy" 클릭

#### 1.3 배포 완료!
몇 분 후 `your-project.vercel.app` 주소로 접속 가능

### 자동 배포
main 브랜치에 푸시하면 자동으로 재배포됩니다.

---

## 2. Netlify 배포

### 장점
- 무료 호스팅
- 자동 HTTPS
- 드래그 앤 드롭 배포
- 폼 처리 기능

### 배포 단계

#### 2.1 빌드
```bash
cd alarm-app
npm run build
```

#### 2.2 Netlify 배포
[netlify.com](https://netlify.com) 방문

**방법 1: 드래그 앤 드롭**
1. Netlify 대시보드 방문
2. `build` 폴더를 드래그 앤 드롭

**방법 2: Git 연동**
1. "New site from Git" 클릭
2. GitHub 저장소 연결
3. 빌드 설정:
   - Base directory: `alarm-app`
   - Build command: `npm run build`
   - Publish directory: `alarm-app/build`
4. "Deploy site" 클릭

#### 2.3 커스텀 도메인 (선택)
Netlify 대시보드에서 "Domain settings" → "Add custom domain"

---

## 3. GitHub Pages 배포

### 장점
- 무료
- GitHub와 통합
- 간단한 설정

### 배포 단계

#### 3.1 패키지 추가
```bash
cd alarm-app
npm install --save-dev gh-pages
```

#### 3.2 package.json 수정
```json
{
  "homepage": "https://yourusername.github.io/readygo",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

#### 3.3 배포
```bash
npm run deploy
```

#### 3.4 GitHub 설정
1. GitHub 저장소 방문
2. Settings → Pages
3. Source: gh-pages branch
4. Save

몇 분 후 `https://yourusername.github.io/readygo` 접속 가능

---

## 4. Firebase Hosting

### 장점
- 무료 (Spark 플랜)
- 빠른 CDN
- 커스텀 도메인 지원
- Firebase 서비스 통합 가능

### 배포 단계

#### 4.1 Firebase CLI 설치
```bash
npm install -g firebase-tools
```

#### 4.2 Firebase 로그인
```bash
firebase login
```

#### 4.3 프로젝트 초기화
```bash
cd alarm-app
firebase init hosting
```

설정:
- Public directory: `build`
- Single-page app: `Yes`
- Automatic builds: `No`

#### 4.4 빌드 및 배포
```bash
npm run build
firebase deploy
```

---

## 5. 도커 컨테이너 배포

### Dockerfile 생성

```dockerfile
# alarm-app/Dockerfile

# Build stage
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### nginx.conf 생성

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # PWA 지원을 위한 헤더
    location ~* \.(?:manifest|appcache|html?|xml|json)$ {
        expires -1;
    }

    # 정적 파일 캐싱
    location ~* \.(?:css|js|jpg|jpeg|gif|png|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### 빌드 및 실행

```bash
# 이미지 빌드
docker build -t readygo .

# 컨테이너 실행
docker run -d -p 80:80 readygo
```

---

## 📱 PWA 설정 확인

배포 후 PWA가 제대로 작동하는지 확인:

### Chrome DevTools 사용
1. F12 → Application 탭
2. Service Workers 확인
3. Manifest 확인
4. Lighthouse 실행 (PWA 점수 확인)

### 필수 확인 사항
- ✅ HTTPS 사용 (localhost 제외)
- ✅ manifest.json 접근 가능
- ✅ Service Worker 등록됨
- ✅ 아이콘 제공
- ✅ 설치 가능

---

## 🔒 환경 변수 설정

필요한 경우 환경 변수 설정:

### .env 파일 생성
```env
REACT_APP_VERSION=1.0.0
REACT_APP_API_URL=https://api.example.com
```

### Vercel 환경 변수
Vercel 대시보드 → Settings → Environment Variables

### Netlify 환경 변수
Netlify 대시보드 → Site settings → Build & deploy → Environment

---

## 🌐 커스텀 도메인 연결

### 1. 도메인 구입
- [Namecheap](https://namecheap.com)
- [Google Domains](https://domains.google)
- [Cloudflare](https://cloudflare.com)

### 2. DNS 설정

#### Vercel
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

#### Netlify
```
Type: CNAME
Name: www
Value: your-site.netlify.app
```

### 3. SSL 인증서
대부분의 호스팅 서비스에서 자동으로 Let's Encrypt SSL 인증서를 제공합니다.

---

## 📊 분석 도구 추가

### Google Analytics

#### 1. GA 추가
```bash
npm install react-ga4
```

#### 2. 코드 추가
```typescript
// src/index.tsx
import ReactGA from 'react-ga4';

ReactGA.initialize('G-XXXXXXXXXX');
ReactGA.send('pageview');
```

### Sentry (에러 추적)

```bash
npm install @sentry/react
```

```typescript
// src/index.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: process.env.NODE_ENV,
});
```

---

## 🔄 CI/CD 설정

### GitHub Actions

`.github/workflows/deploy.yml` 생성:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: |
          cd alarm-app
          npm ci
          
      - name: Build
        run: |
          cd alarm-app
          npm run build
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: ./alarm-app
```

---

## 🎯 성능 최적화

### 1. 이미지 최적화
- WebP 포맷 사용
- 적절한 크기로 리사이징
- Lazy loading 적용

### 2. 번들 크기 최적화
```bash
# 번들 분석
npm install --save-dev webpack-bundle-analyzer
npm run build
npx webpack-bundle-analyzer build/static/js/*.js
```

### 3. 캐싱 전략
- Service Worker 활용
- Cache-Control 헤더 설정
- CDN 사용

### 4. 압축
- Gzip/Brotli 압축 활성화
- 서버 설정에서 자동 압축 설정

---

## ✅ 배포 체크리스트

### 배포 전
- [ ] 모든 테스트 통과
- [ ] 빌드 에러 없음
- [ ] 린터 경고 해결
- [ ] README 작성
- [ ] 환경 변수 설정
- [ ] manifest.json 확인
- [ ] 아이콘 파일 준비

### 배포 후
- [ ] 프로덕션 URL 접속 확인
- [ ] HTTPS 작동 확인
- [ ] PWA 설치 가능 확인
- [ ] 알림 권한 작동 확인
- [ ] 모바일 반응형 확인
- [ ] 크로스 브라우저 테스트
- [ ] Lighthouse 점수 확인 (90+)

---

## 🆘 트러블슈팅

### 문제: 페이지가 blank screen
**해결**: 
- `package.json`의 `homepage` 확인
- 브라우저 콘솔에서 에러 확인
- 빌드 로그 확인

### 문제: Service Worker 등록 실패
**해결**:
- HTTPS 사용 확인 (localhost 제외)
- 브라우저 캐시 삭제
- Service Worker 재등록

### 문제: 알림이 작동하지 않음
**해결**:
- HTTPS 확인
- 브라우저 알림 권한 확인
- Service Worker 상태 확인

---

## 📞 지원

배포 중 문제가 발생하면:
1. GitHub Issues에 문의
2. 호스팅 서비스 문서 확인
3. 커뮤니티 포럼 검색

---

**성공적인 배포를 응원합니다!** 🚀

