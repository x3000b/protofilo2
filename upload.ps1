# Script to upload files to GitHub
Write-Host "Checking for Git..." -ForegroundColor Yellow

# Try to find Git
$gitPath = $null
$possiblePaths = @(
    "C:\Program Files\Git\bin\git.exe",
    "C:\Program Files (x86)\Git\bin\git.exe",
    "$env:LOCALAPPDATA\Programs\Git\bin\git.exe"
)

foreach ($path in $possiblePaths) {
    if (Test-Path $path) {
        $gitPath = $path
        break
    }
}

if (-not $gitPath) {
    Write-Host "Git not found. Please use GitHub web interface:" -ForegroundColor Red
    Write-Host "1. Go to: https://github.com/x3000b/protofilo2" -ForegroundColor Cyan
    Write-Host "2. Click 'uploading an existing file'" -ForegroundColor Cyan
    Write-Host "3. Drag and drop all files" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Or install Git from: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit
}

Write-Host "Git found at: $gitPath" -ForegroundColor Green
Write-Host "Initializing repository..." -ForegroundColor Yellow

# Initialize git
& $gitPath init
& $gitPath add .
& $gitPath commit -m "Initial commit - Portfolio website"
& $gitPath branch -M main
& $gitPath remote add origin https://github.com/x3000b/protofilo2.git
& $gitPath push -u origin main

Write-Host "Done! Files uploaded to GitHub." -ForegroundColor Green

