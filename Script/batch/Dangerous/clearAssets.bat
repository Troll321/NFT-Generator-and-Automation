@echo off
cd ../../scripts
node clearAssets.js
set /P sure=clear ASSETS? 
IF %sure% NEQ true (
    echo Process Aborted
    pause
    goto :EOF
)
set /P isDefault=Default? 
node clearAssets.js %isDefault%   
echo Process complete
pause