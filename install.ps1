$ErrorActionPreference = "Continue"
$env:PATH = "C:\Program Files\nodejs;$env:PATH"
Set-Location "D:\实验动物管理系统\GIBH-LABANIMAL"
Write-Host "Installing dependencies..."
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "Starting dev server..."
    npm run dev
}
