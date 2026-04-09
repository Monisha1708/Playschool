# Push to GitHub Script
Write-Host "Initializing Git repository..." -ForegroundColor Cyan
git init

Write-Host "Adding files..." -ForegroundColor Cyan
git add .

Write-Host "Committing changes..." -ForegroundColor Cyan
git commit -m "Initial commit: Playschool client and server"

Write-Host "Setting branch to main..." -ForegroundColor Cyan
git branch -M main

Write-Host "Checking for existing remote..." -ForegroundColor Cyan
$remote = git remote get-url origin 2>$null
if ($null -ne $remote) {
    Write-Host "Remote already exists: $remote" -ForegroundColor Yellow
} else {
    Write-Host "Adding remote origin..." -ForegroundColor Cyan
    git remote add origin https://github.com/Monisha1708/Playschool.git
}

Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
Write-Host "Note: If this is a new repository, ensure you have created it at https://github.com/Monisha1708/Playschool" -ForegroundColor Yellow
git push -u origin main

Write-Host "Done!" -ForegroundColor Green
