@echo off
setlocal
cd /d "%~dp0"
set "GAME=Mestres_da_Terra_3.51_previa_69.html"
if exist "%GAME%" del /q "%GAME%"
copy /b "Mestres_da_Terra_3.51_previa_69_parts\part-001.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-002.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-003.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-004.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-005.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-006.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-007.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-008.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-009.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-010.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-011.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-012.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-013.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-014.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-015.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-016.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-017.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-018.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-019.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-020.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-021.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-022.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-023.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-024.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-025.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-026.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-027.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-028.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-029.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-030.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-031.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-032.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-033.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-034.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-035.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-036.binpart"+"Mestres_da_Terra_3.51_previa_69_parts\part-037.binpart" "%GAME%" >nul
if errorlevel 1 (
  echo Falha ao reconstruir o jogo. Confira se todas as partes foram baixadas.
  pause
  exit /b 1
)
for %%F in ("%GAME%") do set "SIZE=%%~zF"
if not "%SIZE%"=="29703660" (
  echo Tamanho inesperado: %SIZE% bytes. Esperado: 29703660 bytes.
  pause
  exit /b 1
)
echo Jogo reconstruido com sucesso.
start "" "%GAME%"
exit /b 0
