param(
  [int]$Port = 8765,
  [string]$HostName = '127.0.0.1',
  [string]$Root = (Join-Path $PSScriptRoot 'MapHost')
)

$prefix = "http://$HostName`:$Port/"
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Parse($HostName), $Port)
$listener.Start()

Write-Host "Serving $Root at $prefix"

function Get-ContentType([string]$path) {
  switch ([System.IO.Path]::GetExtension($path).ToLowerInvariant()) {
    '.html' { 'text/html; charset=utf-8' }
    '.js'   { 'application/javascript; charset=utf-8' }
    '.css'  { 'text/css; charset=utf-8' }
    '.json' { 'application/json; charset=utf-8' }
    '.svg'  { 'image/svg+xml' }
    '.png'  { 'image/png' }
    '.jpg'  { 'image/jpeg' }
    '.jpeg' { 'image/jpeg' }
    '.gif'  { 'image/gif' }
    '.ico'  { 'image/x-icon' }
    '.webp' { 'image/webp' }
    '.woff' { 'font/woff' }
    '.woff2' { 'font/woff2' }
    '.map'  { 'application/json; charset=utf-8' }
    '.txt'  { 'text/plain; charset=utf-8' }
    default { 'application/octet-stream' }
  }
}

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    $stream = $client.GetStream()
    $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
    $requestLine = $reader.ReadLine()
    while ($reader.ReadLine()) { }

    if ([string]::IsNullOrWhiteSpace($requestLine)) {
      $client.Close()
      continue
    }

    $parts = $requestLine.Split(' ')
    $requestUri = if ($parts.Length -gt 1) { $parts[1] } else { '/' }
    $requestPathOnly = $requestUri.Split('?')[0].TrimStart('/')
    $requestPath = [Uri]::UnescapeDataString($requestPathOnly)
    if ([string]::IsNullOrWhiteSpace($requestPath)) {
      $requestPath = 'index.html'
    }
    elseif ($requestPath.EndsWith('/')) {
      $requestPath = Join-Path $requestPath 'index.html'
    }

    $candidate = [System.IO.Path]::GetFullPath((Join-Path $Root $requestPath))
    $rootFull = [System.IO.Path]::GetFullPath($Root)
    if (-not $candidate.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -LiteralPath $candidate)) {
      $bytes = [System.Text.Encoding]::UTF8.GetBytes('Not found')
      $header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($bytes.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
      $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
      $stream.Write($headerBytes, 0, $headerBytes.Length)
      $stream.Write($bytes, 0, $bytes.Length)
      $client.Close()
      continue
    }

    $bytes = [System.IO.File]::ReadAllBytes($candidate)
    $header = "HTTP/1.1 200 OK`r`nContent-Type: $(Get-ContentType $candidate)`r`nContent-Length: $($bytes.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
    $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
    $stream.Write($headerBytes, 0, $headerBytes.Length)
    $stream.Write($bytes, 0, $bytes.Length)
    $client.Close()
  }
}
finally {
  $listener.Stop()
}
