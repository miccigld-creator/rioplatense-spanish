$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

if (-not (Test-Path 'node_modules')) {
    if (Test-Path 'package-lock.json') {
        npm ci
    } else {
        npm install
    }
    if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' }
}

npm run build
if ($LASTEXITCODE -ne 0) { throw 'Build failed. Deployment stopped.' }

npx wrangler deploy
if ($LASTEXITCODE -ne 0) { throw 'Cloudflare deployment failed.' }
