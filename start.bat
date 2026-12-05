@echo off
rem Start the AI Roadmap Tracker preview server (http://localhost:4173)
cd /d "%~dp0"
echo Starting AI Roadmap Tracker at http://localhost:4173 ...
npx -y serve -l 4173 .
