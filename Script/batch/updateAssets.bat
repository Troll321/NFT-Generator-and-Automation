@echo off
cd ../scripts
:start
echo true / false
set /P useFile=Use JSON file? 
set data=[]
echo.

IF %useFile% EQU false (
    echo In Array Define Combination
    set /P data=Combination... 
    goto :nodeCall   
)

goto :nodeCall

echo Invalid Arguments
echo.
echo.
goto :start

:nodeCall
node updateAssets.js %useFile% %data%
echo Process Complete
pause