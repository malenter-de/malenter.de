@echo off
rem Start the site on Windows by double-click. Installs pnpm through winget
rem if it is missing, lets pnpm fetch the pinned Node and the packages, then
rem starts the dev server and opens the browser. With arguments it runs that
rem pnpm command instead:  start-windows.cmd build
rem
rem The messages are German because the person who double-clicks this reads
rem German, and without umlauts because cmd's code page mangles them.
rem No parenthesised blocks: a PATH holding "Program Files (x86)" breaks them.
setlocal
cd /d "%~dp0"

where pnpm >nul 2>nul
if not errorlevel 1 goto packages

where winget >nul 2>nul
if errorlevel 1 goto nowinget

echo pnpm fehlt und wird jetzt mit winget installiert ...
winget install --exact --id pnpm.pnpm --source winget --accept-package-agreements --accept-source-agreements
if errorlevel 1 goto failed

rem winget puts pnpm on the PATH of new windows only: add the two places it
rem can be in to this window.
set "PATH=%PATH%;%LOCALAPPDATA%\Microsoft\WinGet\Links;%LOCALAPPDATA%\Microsoft\WinGet\Packages\pnpm.pnpm_Microsoft.Winget.Source_8wekyb3d8bbwe"
where pnpm >nul 2>nul
if errorlevel 1 goto reopen

:packages
echo Node und die Pakete der Seite werden geladen. Beim ersten Mal dauert das einige Minuten ...
call pnpm install --frozen-lockfile
if errorlevel 1 goto failed

if not "%~1"=="" goto command

echo.
echo Die Seite startet, der Browser zeigt sie gleich: http://localhost:4321
echo Dieses Fenster offen lassen. Schliessen beendet die Seite.
echo.
call pnpm dev --open
goto :eof

:command
call pnpm %*
if errorlevel 1 goto failed
echo.
echo Fertig.
pause
goto :eof

:nowinget
echo.
echo winget fehlt auf diesem Rechner. Im Microsoft Store den "App-Installer"
echo aktualisieren und diese Datei noch einmal starten.
pause
exit /b 1

:reopen
echo.
echo pnpm ist installiert. Dieses Fenster schliessen und die Datei noch einmal
echo doppelklicken.
pause
exit /b 0

:failed
echo.
echo Das hat nicht geklappt. Die Meldungen darueber sagen, woran es lag.
pause
exit /b 1
