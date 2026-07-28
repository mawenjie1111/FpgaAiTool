param(
  [int]$FrontendPort = 5173,
  [int]$BackendPort = 8000,
  [switch]$SkipBackendHealthCheck
)

$ErrorActionPreference = 'Stop'

function Resolve-PythonExecutable {
  $venvPython = Join-Path $repoRoot '.venv\Scripts\python.exe'

  if (Test-Path $venvPython) {
    return (Resolve-Path $venvPython).Path
  }

  $pythonCommand = Get-Command python -ErrorAction SilentlyContinue

  if ($pythonCommand) {
    return $pythonCommand.Source
  }

  throw 'Python executable was not found. Create .venv or activate a Python environment first.'
}

function Resolve-NpmExecutable {
  $npmCommand = Get-Command npm.cmd -ErrorAction SilentlyContinue

  if ($npmCommand) {
    return $npmCommand.Source
  }

  $npmCommand = Get-Command npm -ErrorAction SilentlyContinue

  if ($npmCommand) {
    return $npmCommand.Source
  }

  throw 'npm executable was not found. Install Node.js dependencies first.'
}

function Wait-BackendHealthy {
  param(
    [string]$HealthUrl,
    [int]$TimeoutSeconds = 20
  )

  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)

  while ((Get-Date) -lt $deadline) {
    try {
      $response = Invoke-RestMethod -Uri $HealthUrl -Method Get -TimeoutSec 2

      if ($response.status -eq 'ok') {
        return $true
      }
    }
    catch {
      Start-Sleep -Milliseconds 500
    }
  }

  return $false
}

$repoRoot = Split-Path -Parent $PSCommandPath
Set-Location $repoRoot

$pythonExe = Resolve-PythonExecutable
$npmExe = Resolve-NpmExecutable
$backendStdoutLogPath = Join-Path $env:TEMP 'fpga_2-backend-dev.stdout.log'
$backendStderrLogPath = Join-Path $env:TEMP 'fpga_2-backend-dev.stderr.log'
$backendHealthUrl = "http://127.0.0.1:$BackendPort/api/health"
$backendArgs = @(
  '-m', 'uvicorn',
  'backend.app.main:app',
  '--reload',
  '--host', '127.0.0.1',
  '--port', "$BackendPort"
)

foreach ($logPath in @($backendStdoutLogPath, $backendStderrLogPath)) {
  if (Test-Path $logPath) {
    Remove-Item -LiteralPath $logPath -Force
  }
}

$backendProcess = Start-Process `
  -FilePath $pythonExe `
  -ArgumentList $backendArgs `
  -WorkingDirectory $repoRoot `
  -RedirectStandardOutput $backendStdoutLogPath `
  -RedirectStandardError $backendStderrLogPath `
  -PassThru `
  -WindowStyle Hidden

Write-Host "Backend starting on http://127.0.0.1:$BackendPort"
Write-Host "Backend stdout log: $backendStdoutLogPath"
Write-Host "Backend stderr log: $backendStderrLogPath"

try {
  if (-not $SkipBackendHealthCheck) {
    $healthy = Wait-BackendHealthy -HealthUrl $backendHealthUrl

    if (-not $healthy) {
      if ($backendProcess -and -not $backendProcess.HasExited) {
        taskkill /PID $backendProcess.Id /T /F | Out-Null
      }

      $stdoutTail = ''
      $stderrTail = ''

      if (Test-Path $backendStdoutLogPath) {
        $stdoutTail = (Get-Content $backendStdoutLogPath -Tail 20) -join [Environment]::NewLine
      }

      if (Test-Path $backendStderrLogPath) {
        $stderrTail = (Get-Content $backendStderrLogPath -Tail 20) -join [Environment]::NewLine
      }

      throw "Backend failed health check: $backendHealthUrl`nBackend stdout log: $backendStdoutLogPath`nBackend stderr log: $backendStderrLogPath`nSTDOUT:`n$stdoutTail`nSTDERR:`n$stderrTail"
    }
  }

  Write-Host "Frontend starting on http://127.0.0.1:$FrontendPort"
  & $npmExe run dev -- --host 127.0.0.1 --port $FrontendPort
}
finally {
  if ($backendProcess -and -not $backendProcess.HasExited) {
    taskkill /PID $backendProcess.Id /T /F | Out-Null
  }
}
