param(
  [int]$FrontendPort = 5173,
  [int]$BackendPort = 8000,
  [switch]$SkipBackendHealthCheck
)

$ErrorActionPreference = 'Stop'

function Test-PythonExecutable {
  param(
    [string]$Path
  )

  if (-not $Path -or -not (Test-Path -LiteralPath $Path)) {
    return $false
  }

  try {
    & $Path -c 'import sys; print(sys.executable)' *> $null
    return $LASTEXITCODE -eq 0
  }
  catch {
    return $false
  }
}

function Resolve-PythonExecutable {
  $venvPython = Join-Path $repoRoot '.venv\Scripts\python.exe'

  if (Test-PythonExecutable -Path $venvPython) {
    return (Resolve-Path $venvPython).Path
  }

  if (Test-Path -LiteralPath $venvPython) {
    Write-Warning "Ignoring invalid project Python environment: $venvPython"
  }

  $pythonCommands = @(
    (Get-Command python.exe -ErrorAction SilentlyContinue),
    (Get-Command python -ErrorAction SilentlyContinue)
  ) | Where-Object { $_ } | Select-Object -Unique

  foreach ($pythonCommand in $pythonCommands) {
    $candidatePath = $pythonCommand.Source

    if (Test-PythonExecutable -Path $candidatePath) {
      return $candidatePath
    }
  }

  throw "No usable Python executable was found. Run 'npm run setup' to create .venv, or activate a Python/Conda environment that has backend dependencies installed."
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

  throw "npm executable was not found. Install Node.js, then run 'npm ci' or 'npm run setup' from the repository root."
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
$logRunId = "{0}-{1}" -f (Get-Date -Format 'yyyyMMdd-HHmmss-fff'), $PID
$backendStdoutLogPath = Join-Path $env:TEMP "fpga_2-backend-dev.$logRunId.stdout.log"
$backendStderrLogPath = Join-Path $env:TEMP "fpga_2-backend-dev.$logRunId.stderr.log"
$backendHealthUrl = "http://127.0.0.1:$BackendPort/api/health"
$backendArgs = @(
  '-m', 'uvicorn',
  'backend.app.main:app',
  '--reload',
  '--host', '127.0.0.1',
  '--port', "$BackendPort"
)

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
