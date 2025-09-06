@echo off
echo Setting up React for Citizen Portal...
echo.

echo Installing Node.js dependencies...
npm install

echo.
echo Building React components...
npm run build

echo.
echo Setup complete! You can now run the website with:
echo npm start
echo.
echo Or open index.html directly in your browser.
echo.
pause
