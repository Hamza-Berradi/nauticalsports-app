#!/usr/bin/env pwsh
# Add dynamic export to all dashboard pages

$dashboardPages = @(
    "admin/content/page.tsx",
    "admin/page.tsx",
    "customer/favorites/page.tsx",
    "customer/page.tsx",
    "customer/profile/page.tsx",
    "customer/reviews/page.tsx",
   "customer/settings/page.tsx",
    "page.tsx",
    "partner/inventory/new/page.tsx",
    "partner/inventory/page.tsx",
    "partner/orders/page.tsx",
    "partner/page.tsx",
    "provider/earnings/page.tsx",
    "provider/inventory/new/page.tsx",
    "provider/inventory/page.tsx"
)

foreach ($page in $dashboardPages) {
    $filePath = "c:/Users/Huawei/Desktop/nauticalsports-project/frontend/src/app/dashboard/$page"
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw
        if ($content -notmatch "export const dynamic") {
            # Find the line after imports (usually after "use client" and imports)
            $lines = Get-Content $filePath
            $insertIndex = 0
            for ($i = 0; $i -lt $lines.Count; $i++) {
                if ($lines[$i] -match "^import " -or $lines[$i] -match "^'use client'|^`"use client`"") {
                    $insertIndex = $i + 1
                }
                if ($lines[$i] -match "^export default" -or $lines[$i] -match "^export function") {
                    break
                }
            }
            # Insert the export
            $newLines = @()
            for ($i = 0; $i -lt $lines.Count; $i++) {
                $newLines += $lines[$i]
                if ($i -eq $insertIndex) {
                    $newLines += ""
                    $newLines += "export const dynamic = 'force-dynamic';"
                }
            }
            $newLines | Set-Content $filePath
            Write-Host "Added dynamic export to $page"
        }
    }
}
