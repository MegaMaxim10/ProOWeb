param(
  [switch]$KeepStack
)

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$composeFile = Join-Path $root "deployment/docker/docker-compose.test.yml"

function Invoke-Step([string]$Name, [scriptblock]$Command) {
  Write-Host "==> $Name" -ForegroundColor Cyan
  & $Command
  if ($LASTEXITCODE -ne 0) {
    throw "$Name a echoue (code $LASTEXITCODE)."
  }
}

function Wait-Http([string]$Url, [int]$Attempts = 90) {
  for ($attempt = 1; $attempt -le $Attempts; $attempt += 1) {
    try {
      $response = Invoke-WebRequest -UseBasicParsing -Uri $Url -TimeoutSec 3
      if ($response.StatusCode -ge 200 -and $response.StatusCode -lt 500) {
        return
      }
    }
    catch {
      Start-Sleep -Seconds 2
    }
  }
  throw "Le service $Url n'est pas devenu disponible."
}

Push-Location $root
try {
  Invoke-Step "Generation de la matrice BPMN" { node scripts/generate-bpmn-test-matrix.js }
  Invoke-Step "Construction et demarrage de PostgreSQL, Spring Boot et Nginx/React" {
    docker compose -f $composeFile up -d --build --wait
  }
  Wait-Http "http://127.0.0.1:8280/api/system-health"
  Wait-Http "http://127.0.0.1:3200/"

  Push-Location "src/frontend/web/react"
  try {
    Invoke-Step "Tests E2E reels de toutes les branches BPMN" { npm.cmd run test:e2e:real }
  }
  finally {
    Pop-Location
  }

  Invoke-Step "Verification de la persistance PostgreSQL" {
    docker compose -f $composeFile exec -T db psql -U prooweb -d prooweb -v ON_ERROR_STOP=1 -c "SELECT COUNT(*) AS persisted_business_rows FROM shared_commande UNION ALL SELECT COUNT(*) FROM shared_demandereapprovisionnement UNION ALL SELECT COUNT(*) FROM shared_reclamation;"
  }
}
finally {
  if (-not $KeepStack) {
    docker compose -f $composeFile down --volumes
  }
  Pop-Location
}
