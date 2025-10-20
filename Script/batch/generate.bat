@echo off
cd ../scripts
set /P AMOUNT=How much ... 
node generate.js random %AMOUNT%
echo Process Complete
pause