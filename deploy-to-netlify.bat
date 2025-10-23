@echo off
echo ========================================
echo ReadyGo - Netlify 배포 스크립트
echo ========================================
echo.

cd /d "%~dp0"

echo [1/6] Git 상태 확인...
git status
echo.

echo [2/6] 모든 파일 추가...
git add .
echo.

echo [3/6] 커밋 생성...
git commit -m "ReadyGo v1.0 - Netlify 배포 준비"
echo.

echo [4/6] GitHub 푸시 (선택)...
echo 원격 저장소가 설정되어 있다면 푸시하세요:
echo git push
echo.

echo [5/6] 프로젝트 빌드...
call npm run build
echo.

echo [6/6] Netlify 배포 준비 완료!
echo.
echo ========================================
echo 다음 중 하나를 선택하세요:
echo ========================================
echo.
echo 방법 1: Netlify 웹사이트에서 배포 (드래그 앤 드롭)
echo   1. https://app.netlify.com/drop 방문
echo   2. build 폴더를 드래그 앤 드롭
echo   3. 완료!
echo.
echo 방법 2: Netlify CLI 사용 (자동 배포)
echo   1. npm install -g netlify-cli
echo   2. netlify login
echo   3. netlify deploy --prod --dir=build
echo.
echo 방법 3: GitHub 연동 (자동 재배포)
echo   1. https://app.netlify.com 로그인
echo   2. New site from Git
echo   3. GitHub 저장소 선택
echo   4. 설정 확인 후 Deploy
echo.
echo ========================================
echo build 폴더가 생성되었습니다!
echo.

explorer build

echo.
echo 배포 완료 후 URL을 받게 됩니다!
echo 예: https://readygo-alarm-app.netlify.app
echo.

pause

