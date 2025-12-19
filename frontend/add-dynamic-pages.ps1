#!/usr/bin/env pwsh
# Add dynamic export to all app pages that fetch data

$pages = @(
    "activities/page.tsx",
    "destinations/page.tsx",
    "marketplace/page.tsx",
    "blog/page.tsx"
)

foreach ($page in $pages) {
    $filePath = "c:/Users/Huawei/Desktop/nauticalsports-project/frontend/src/app/$page"
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw
        if ($content -notmatch "export const dynamic") {
            # Add after imports, before first function/component
            $lines = Get-Content $filePath
            $newLines = @()
            $added = $false
            for ($i = 0; $i -lt $lines.Count; $i++) {
                $newLines += $lines[$i]
                # Add after last import and before any export default/function
                if (!$added -and $lines[$i] -match "^import " -and ($i + 1 -lt $lines.Count) -and $lines[$i + 1] -notmatch "^import ") {
                    $newLines += ""
                    $newLines += "export const dynamic = 'force-dynamic';"
                    $added = $true
                }
            }
            if ($added) {
                $newLines | Set-Content $filePath
                Write-Host "Added dynamic export to $page"
            }
        }
    }
}
