; The single exe handed to the user. electron-builder's own portable exe unpacks the whole app
; again on every start; this one unpacks once per build into the user's local app data and from
; then on only starts what is already there.
; Defines passed by tools/pack.js: SRC (unpacked app folder), OUT, ICON, BUILD (a name for this
; build), VERSION (x.y.z), and BANNER when the Banner plug-in is at hand.

Unicode true
!include "FileFunc.nsh"

Name "Rubik Cube Solver"
OutFile "${OUT}"
Icon "${ICON}"
RequestExecutionLevel user
SilentInstall silent
; Not solid: unpacking is quicker, and the size is not what matters here.
SetCompressor lzma
CRCCheck off

VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "Rubik Cube Solver"
VIAddVersionKey "FileDescription" "Rubik Cube Solver"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "ProductVersion" "${VERSION}"

Section
  StrCpy $0 "$LOCALAPPDATA\RubikCubeSolverApp"
  IfFileExists "$0\${BUILD}\ready" run
  !ifdef BANNER
    Banner::show /NOUNLOAD "Rubik Cube Solver ilk açılışa hazırlanıyor..."
  !endif
  ; Older builds go; this folder holds nothing but unpacked copies of the app.
  RMDir /r "$0"
  ClearErrors
  SetOutPath "$0\${BUILD}"
  File /r "${SRC}\*.*"
  !ifdef BANNER
    Banner::destroy
  !endif
  IfErrors 0 unpacked
    MessageBox MB_OK|MB_ICONSTOP "Rubik Cube Solver açılamadı: dosyalar şuraya yazılamadı:$\r$\n$0"
    Abort
  unpacked:
  FileOpen $1 "$0\${BUILD}\ready" w
  FileClose $1
  run:
  ${GetParameters} $2
  SetOutPath "$EXEDIR"
  Exec '"$0\${BUILD}\Rubik Cube Solver.exe" $2'
SectionEnd
