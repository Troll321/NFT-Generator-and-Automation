@echo off
cd ../scripts
node makeFolder.js
node toFolder.js
node rename.js
echo Process Complete
pause