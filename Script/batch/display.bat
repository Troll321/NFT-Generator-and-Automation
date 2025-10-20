@echo off
cd ../scripts
node display.js
cd ..
start chrome http://localhost:3000
npm run start