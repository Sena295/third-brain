@echo off
"%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /codepage:65001 /target:winexe /optimize /out:"%~dp0..\CenterSkills.exe" /reference:System.Windows.Forms.dll /reference:System.Drawing.dll "%~dp0CenterSkills.cs"
