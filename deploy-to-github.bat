@echo off
echo ========================================
echo ReadyGo - GitHub 배포 스크립트
echo ========================================
echo.

cd /d "%~dp0"

echo [1/5] Git 상태 확인 중...
git status
echo.

echo [2/5] 모든 파일 추가 중...
git add .
echo.

echo [3/5] 커밋 생성 중...
git commit -m "ReadyGo v1.0 - 완성된 알람 앱"
echo.

echo [4/5] 원격 저장소 확인...
echo.
echo ⚠️ 다음 단계를 수동으로 실행해주세요:
echo.
echo 1. GitHub에서 새 저장소 만들기:
echo    https://github.com/new
echo.
echo 2. 저장소 이름: readygo-alarm-app
echo.
echo 3. 원격 저장소 연결 (YOUR_USERNAME 변경):
echo    git remote add origin https://github.com/YOUR_USERNAME/readygo-alarm-app.git
echo.
echo 4. 푸시:
echo    git branch -M main
echo    git push -u origin main
echo.
echo 5. Vercel 배포 (선택):
echo    npx vercel
echo.

pause

