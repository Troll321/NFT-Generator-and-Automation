@echo off
cd ../../scripts
set /P sure=clear ASSETS and RESULT? 
IF %sure% NEQ true (
    echo Process Aborted
    pause
    goto :EOF
)
set /P isDefault=Default? 
node cleanup.js
node clearAssets.js %isDefault%   
echo Process complete
pause