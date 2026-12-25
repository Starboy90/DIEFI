$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $Root
Write-Host "Installing DIEFI workspaces..." -ForegroundColor Cyan
npm.cmd install
if (-not (Test-Path "$Root\backend\.env")) {
  Copy-Item "$Root\backend\.env.example" "$Root\backend\.env"
  Write-Host "Created backend\.env. Edit DATABASE_URL and JWT secrets before database migration." -ForegroundColor Yellow
}
if (-not (Test-Path "$Root\frontend\.env.local")) {
  Copy-Item "$Root\frontend\.env.example" "$Root\frontend\.env.local"
}
Write-Host "DIEFI dependencies installed. For database setup, edit backend\.env, then run npm.cmd run db:generate and npm.cmd run db:migrate." -ForegroundColor Green
