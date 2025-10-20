@echo off
cd ../../scripts
set /P sure=clear RESULT? 
IF %sure% NEQ true (
    echo Process Aborted
    pause
    goto :EOF
)
node cleanup.js
echo Process complete
pause