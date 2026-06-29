$ErrorActionPreference = "Stop"
$nodePath = "C:\Program Files\nodejs"
$projectDir = "D:\实验动物管理系统\GIBH-LABANIMAL"

Write-Host "Node version:"
& "$nodePath\node.exe" --version

Write-Host "`nInstalling dependencies..."
$env:PATH = "$nodePath;$nodePath\node_modules\npm\bin;$env:PATH"
Set-Location $projectDir

Write-Host "Current directory: $(Get-Location)"
Write-Host "npm version:"
& "$nodePath\npm.cmd" --version

Write-Host "`nRunning npm install..."
& "$nodePath\npm.cmd" install --verbose

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nDependencies installed successfully!"
    Write-Host "`nStarting dev server..."
    & "$nodePath\npm.cmd" run dev
} else {
    Write-Host "`nFailed to install dependencies. Exit code: $LASTEXITCODE"
}
