@echo off
cd ../scripts
:start
echo true / false
set /P useFile=Use JSON file? 
set data=
set emptyFile=false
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
node generate.js manual %useFile% %data% %emptyFile%
echo Process Complete
pause