Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $projectRoot

if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "Created .env from .env.example. Update DATABASE_URL if needed."
}

Write-Host "Starting TaskFlow backend at http://127.0.0.1:8000"
uv run uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
