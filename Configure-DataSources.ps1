$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)
$jobs = @(
    @{ Folder='01-bank-marketing'; Model='MarketingContacts'; Table='MarketingContacts'; File='term-deposit-marketing-2020.csv' },
    @{ Folder='02-insurance-claims'; Model='Insurance_Pets'; Table='fact_claims'; File='fact_claims.csv' },
    @{ Folder='02-insurance-claims'; Model='Insurance_Pets'; Table='dim_policy'; File='dim_policy.csv' },
    @{ Folder='03-sales-profitability'; Model='Sales_Profitability'; Table='financials'; File='Financial Sample.xlsx' }
)
foreach ($job in $jobs) {
    $dir = Join-Path $root $job.Folder
    $source = Join-Path (Join-Path $dir 'data') $job.File
    $model = Join-Path $dir ($job.Model + '.SemanticModel\definition\tables\' + $job.Table + '.tmdl')
    if (!(Test-Path -LiteralPath $source) -or !(Test-Path -LiteralPath $model)) { throw "Missing source or model: $source / $model" }
    $content = [System.IO.File]::ReadAllText($model)
    $pattern = 'File\.Contents\("[^"\r\n]+"\)'
    if ([regex]::Matches($content,$pattern).Count -ne 1) { throw "Unexpected number of File.Contents() sources in $model" }
    $path = $source.Replace('"','""')
    $replacement = 'File.Contents("' + $path + '")'
    $content = [regex]::Replace($content,$pattern,[System.Text.RegularExpressions.MatchEvaluator]{ param($match) $replacement })
    [System.IO.File]::WriteAllText($model,$content,$utf8)
    Write-Host "Source configured: $($job.File)" -ForegroundColor Green
}
Write-Host 'Open the PBIP files in Power BI Desktop and select Refresh.' -ForegroundColor Green
