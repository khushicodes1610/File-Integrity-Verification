param(
    [Parameter(Mandatory = $true)]
    [string]$FilePath,

    [string]$ExpectedHash = ""
)

if (-not (Test-Path -LiteralPath $FilePath)) {
    Write-Error "File not found: $FilePath"
    exit 1
}

$hash = (Get-FileHash -LiteralPath $FilePath -Algorithm SHA256).Hash.ToLower()
Write-Output "SHA-256: $hash"

if ($ExpectedHash) {
    if ($hash -eq $ExpectedHash.Trim().ToLower()) {
        Write-Output "STATUS: OK (file integrity verified)"
        exit 0
    } else {
        Write-Output "STATUS: MODIFIED (hash mismatch detected)"
        exit 1
    }
}
