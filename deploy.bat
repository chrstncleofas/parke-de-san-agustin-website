@echo off
echo ========================================
echo   Parke de San Agustin - Netlify Deployment
echo ========================================
echo.
echo Building production version...
call npm run build
echo.
echo ========================================
echo   DEPLOYMENT READY!
echo ========================================
echo.
echo Your website is ready for deployment!
echo.
echo NEXT STEPS:
echo 1. Go to: https://app.netlify.com/drop
echo 2. Drag the 'build' folder to the page
echo 3. Your website will be live instantly!
echo.
echo Build folder location:
echo %CD%\build
echo.
echo ========================================
pause
