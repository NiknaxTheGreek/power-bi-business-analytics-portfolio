$ErrorActionPreference = 'Stop'
$source = $PSScriptRoot
$repoUrl = 'https://github.com/NiknaxTheGreek/power-bi-portfolio.git'
$clone = Join-Path ([System.IO.Path]::GetTempPath()) ('power-bi-portfolio-upload-' + [guid]::NewGuid().ToString('N'))
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw 'Git is not installed. Install Git for Windows, then rerun this script.' }
git clone $repoUrl $clone
if ($LASTEXITCODE -ne 0) { throw 'Clone failed. Check your GitHub login and connection.' }
$items = @('README.md','SETUP.md','VALIDATION.md','.gitignore','Configure-DataSources.ps1','01-bank-marketing','02-insurance-claims','03-sales-profitability')
foreach($name in $items){
 $p=Join-Path $source $name
 if (!(Test-Path -LiteralPath $p)) { throw "Missing bundle item: $p" }
 $target = Join-Path $clone $name
 if (Test-Path -LiteralPath $target -PathType Container) { Remove-Item -LiteralPath $target -Recurse -Force }
 Copy-Item -LiteralPath $p -Destination $target -Force -Recurse
}
Push-Location $clone
try {
 git add -A
 if ($LASTEXITCODE -ne 0) { throw 'Git add failed.' }
 git diff --cached --quiet
 if ($LASTEXITCODE -eq 0) { Write-Host 'No changes to publish.'; return }
 git commit -m 'Publish three Power BI case studies, reports and report previews'
 if ($LASTEXITCODE -ne 0) { throw 'Git commit failed. Configure your local Git user.name and user.email.' }
 git push origin main
 if ($LASTEXITCODE -ne 0) { throw 'Git push failed. Sign in through Git Credential Manager and retry.' }
 Write-Host 'Published: https://github.com/NiknaxTheGreek/power-bi-portfolio' -ForegroundColor Green
} finally { Pop-Location }
