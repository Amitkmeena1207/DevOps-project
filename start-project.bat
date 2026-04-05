@echo off
echo ===================================================
echo Starting E-Commerce DevOps Microservices Project...
echo ===================================================

echo Starting User Service (Port 3001)...
start cmd /k "cd user-service && npm start"

echo Starting Product Service (Port 3002)...
start cmd /k "cd product-service && npm start"

echo Starting Order Service (Port 3003)...
start cmd /k "cd order-service && npm start"

echo Starting Frontend UI Simulator...
start cmd /k "cd frontend && npm run dev"

echo.
echo All microservices and the Frontend application have been started!
echo Four new terminal windows should have popped up. Please keep them open while you test the app.
echo.
echo Go to your web browser and open: http://localhost:5173
echo ===================================================
pause
