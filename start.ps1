param(
  [int]$LauncherPort = 8780,
  [int]$MapPort = 8781,
  [int]$VehiclePort = 8782
)

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$logDir = Join-Path $root 'logs'
New-Item -ItemType Directory -Path $logDir -Force | Out-Null

$server = Join-Path $root 'tools\static-server.ps1'
$launcherRoot = Join-Path $root 'launcher'
$mapRoot = Join-Path $root 'apps\mapcalc'
$vehicleRoot = Join-Path $root 'apps\vehiclegrabber'

$services = @(
  @{ Name = 'launcher'; Port = $LauncherPort; Root = $launcherRoot },
  @{ Name = 'mapcalc'; Port = $MapPort; Root = $mapRoot },
  @{ Name = 'vehiclegrabber'; Port = $VehiclePort; Root = $vehicleRoot }
)

$pidFile = Join-Path $logDir 'pids.txt'
if (Test-Path -LiteralPath $pidFile) {
  Get-Content -LiteralPath $pidFile | ForEach-Object {
    $pidValue = $_ -as [int]
    if ($pidValue) {
      Stop-Process -Id $pidValue -Force -ErrorAction SilentlyContinue
    }
  }
}

'' | Set-Content -LiteralPath $pidFile -Encoding ascii

foreach ($service in $services) {
  $out = Join-Path $logDir "$($service.Name).out.log"
  $err = Join-Path $logDir "$($service.Name).err.log"
  Remove-Item -LiteralPath $out, $err -Force -ErrorAction SilentlyContinue
  $process = Start-Process -FilePath 'powershell.exe' `
    -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $server, '-Port', $service.Port, '-Root', $service.Root `
    -WorkingDirectory $root `
    -WindowStyle Hidden `
    -RedirectStandardOutput $out `
    -RedirectStandardError $err `
    -PassThru
  Add-Content -LiteralPath $pidFile -Value $process.Id -Encoding ascii
}

Start-Sleep -Milliseconds 800
Write-Host "Squad Map Out is running:"
Write-Host "  launcher       http://127.0.0.1:$LauncherPort/"
Write-Host "  map calculator http://127.0.0.1:$MapPort/"
Write-Host "  vehicle tool   http://127.0.0.1:$VehiclePort/"
