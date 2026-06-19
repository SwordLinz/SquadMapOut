$pidFile = Join-Path $PSScriptRoot 'logs\pids.txt'
if (-not (Test-Path -LiteralPath $pidFile)) {
  Write-Host 'No running service pid file found.'
  exit 0
}

Get-Content -LiteralPath $pidFile | ForEach-Object {
  $pidValue = $_ -as [int]
  if ($pidValue) {
    Stop-Process -Id $pidValue -Force -ErrorAction SilentlyContinue
  }
}

Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue
Write-Host 'Stopped Squad Map Out services.'
