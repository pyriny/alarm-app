# GitHub 인증 설정 가이드

## 🔐 GitHub Personal Access Token 생성

GitHub는 보안을 위해 비밀번호 대신 **Personal Access Token**을 사용합니다.

---

## 📋 Token 생성 단계 (5분)

### Step 1: GitHub Settings 접속

**바로 가기**: https://github.com/settings/tokens

또는:
1. GitHub 로그인
2. 우측 상단 프로필 사진 클릭
3. **Settings** 클릭
4. 좌측 메뉴 맨 아래 **Developer settings** 클릭
5. **Personal access tokens** → **Tokens (classic)** 클릭

---

### Step 2: 새 Token 생성

1. **"Generate new token"** 클릭
2. **"Generate new token (classic)"** 선택

---

### Step 3: Token 설정

**Note (토큰 이름)**:
```
ReadyGo Deployment Token
```

**Expiration (만료 기간)**:
```
90 days (또는 원하는 기간)
```

**Select scopes (권한 선택)**:
```
☑️ repo (전체 체크)
  ☑️ repo:status
  ☑️ repo_deployment
  ☑️ public_repo
  ☑️ repo:invite
  ☑️ security_events
```

**Generate token 클릭!**

---

### Step 4: Token 복사

⚠️ **중요**: Token은 한 번만 표시됩니다!

```
ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**즉시 복사하세요!** (메모장에 임시 저장 추천)

---

## 🚀 Git Push 실행

### Token 사용 방법

**옵션 A: 명령어로 푸시 (추천)**

Token을 복사한 상태에서:

```bash
git push -u origin main
```

**Username**: `pyriny`  
**Password**: `ghp_xxxxxxxxxxxx` (복사한 Token 붙여넣기)

---

**옵션 B: URL에 Token 포함**

```bash
git remote set-url origin https://ghp_YOUR_TOKEN@github.com/pyriny/alarm-app.git
git push -u origin main
```

⚠️ YOUR_TOKEN을 실제 토큰으로 변경!

---

**옵션 C: Git Credential Manager 사용**

```bash
# Windows에서 자동으로 Token 저장
git config --global credential.helper wincred

# 푸시 (Token 입력 요청됨)
git push -u origin main
```

---

## 🎯 빠른 가이드

### 지금 바로 실행:

**1단계: Token 생성**
- https://github.com/settings/tokens/new
- Note: `ReadyGo Token`
- repo 권한 체크
- Generate token
- **Token 복사!**

**2단계: 푸시**
```bash
cd alarm-app
git push -u origin main
```
- Username: `pyriny`
- Password: [복사한 Token 붙여넣기]

**완료!** 🎉

---

## 🔄 이후 푸시할 때

Token이 저장되면:
```bash
git push
```
→ 비밀번호 묻지 않고 바로 푸시됩니다!

---

## 🆘 문제 해결

### Token을 잊어버렸을 때
```
새 Token 생성:
https://github.com/settings/tokens/new

기존 Token 삭제:
https://github.com/settings/tokens
```

### 계속 비밀번호를 물어볼 때
```bash
# Credential helper 설정
git config --global credential.helper wincred
```

### Token이 작동하지 않을 때
```
권한 확인:
- repo 권한이 체크되어 있는지 확인
- Token이 만료되지 않았는지 확인
```

---

## 💡 보안 팁

### ✅ 해야 할 것
- Token을 안전한 곳에 보관
- 만료 기간 설정
- 필요한 권한만 부여

### ❌ 하지 말아야 할 것
- Token을 코드에 포함
- Token을 공개 저장소에 커밋
- Token을 다른 사람과 공유

---

## 🎊 완료!

Token 생성 후 푸시하면:
```
✅ GitHub 저장소에 코드 업로드 완료!
✅ Netlify 연동 준비 완료!
```

**다음 단계**: Netlify 연동 (NETLIFY_DEPLOY.md 참고)

---

**성공적인 푸시를 응원합니다!** 🚀

