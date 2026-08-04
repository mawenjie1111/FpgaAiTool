param(
  [switch]$RecreateVenv
)

$ErrorActionPreference = 'Stop'

function Resolve-NpmExecutable {
  $npmCommand = Get-Command npm.cmd -ErrorAction SilentlyContinue

  if ($npmCommand) {
    return $npmCommand.Source
  }

  $npmCommand = Get-Command npm -ErrorAction SilentlyContinue

  if ($npmCommand) {
    return $npmCommand.Source
  }

  throw 'npm executable was not found. Install Node.js 20.19+ or 22.12+ and try again.'
}

function Resolve-PythonOnPath {
  $pythonCommands = @(
    (Get-Command python.exe -ErrorAction SilentlyContinue),
    (Get-Command python -ErrorAction SilentlyContinue)
  ) | Where-Object { $_ } | Select-Object -Unique

  foreach ($pythonCommand in $pythonCommands) {
    $candidatePath = $pythonCommand.Source

    try {
      & $candidatePath -c 'import sys; print(sys.executable)' *> $null

      if ($LASTEXITCODE -eq 0) {
        return $candidatePath
      }
    }
    catch {
      continue
    }
  }

  throw 'No usable Python executable was found on PATH. Install Python 3.11+ or activate a Conda environment and try again.'
}

$repoRoot = Split-Path -Parent $PSCommandPath
Set-Location $repoRoot

$npmExe = Resolve-NpmExecutable
$pythonExe = Resolve-PythonOnPath
$venvDir = Join-Path $repoRoot '.venv'
$venvPython = Join-Path $venvDir 'Scripts\python.exe'

if ($RecreateVenv -and (Test-Path -LiteralPath $venvDir)) {
  Write-Host "Removing existing virtual environment: $venvDir"
  Remove-Item -LiteralPath $venvDir -Recurse -Force
}

Write-Host 'Installing frontend dependencies with npm ci...'
& $npmExe ci

if (-not (Test-Path -LiteralPath $venvPython)) {
  Write-Host "Creating backend virtual environment with $pythonExe..."
  & $pythonExe -m venv $venvDir
}

try {
  & $venvPython -c 'import sys; print(sys.executable)' *> $null
}
catch {
  throw "The project virtual environment exists but is not usable. Run 'powershell -ExecutionPolicy Bypass -File .\setup-dev.ps1 -RecreateVenv' to recreate it."
}

if ($LASTEXITCODE -ne 0) {
  throw "The project virtual environment exists but is not usable. Run 'powershell -ExecutionPolicy Bypass -File .\setup-dev.ps1 -RecreateVenv' to recreate it."
}

Write-Host 'Installing backend dependencies...'
& $venvPython -m pip install --upgrade pip
& $venvPython -m pip install -r (Join-Path $repoRoot 'backend\requirements.txt')

Write-Host ''
Write-Host 'Development environment is ready.'
Write-Host 'Start the app with: npm run dev:all'
