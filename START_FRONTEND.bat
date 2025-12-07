@echo off
echo Starting Frontend Development Server...
echo.
cd frontend
echo Installing dependencies if needed...
call npm install
echo.
echo Starting React development server...
echo Frontend will be available at: http://localhost:3000
echo.
call npm start

