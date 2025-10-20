@echo off
cd ../scripts
if [%1] == [] (
    echo Type "all" or Array[]
    set /P param=Method... 
    node restore.js %param%
    goto :EOF
)

node restore.js %1