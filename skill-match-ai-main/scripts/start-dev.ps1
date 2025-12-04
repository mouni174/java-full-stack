<#
Simple helper to start backend + frontend on Windows (PowerShell).
Usage from project root (frontend folder):
  npm run dev:all -- -BackendPath "C:\path\to\backend" -BackendType maven

Parameters:
  -BackendPath : Path to backend project (default: ../backend)
  -BackendType : auto|maven|gradle|jar (auto will detect maven/gradle/wrapper)
  -JarPath     : If BackendType=jar, provide path to jar file
#>
param(
    [string]$BackendPath = "..\backend",
    [ValidateSet('auto','maven','gradle','jar')]
    [string]$BackendType = 'auto',
    [string]$JarPath = ''
)

function Write-Log($msg) { Write-Host "[start-dev] $msg" }

# Resolve full path
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendFull = Resolve-Path -LiteralPath (Join-Path $scriptDir $BackendPath) -ErrorAction SilentlyContinue
if (-not $backendFull) {
    Write-Log "Backend path '$BackendPath' not found relative to script. Trying literal path..."
    if (Test-Path $BackendPath) { $backendFull = Resolve-Path -LiteralPath $BackendPath }
}

if (-not $backendFull) {
    Write-Log "ERROR: Backend path not found: $BackendPath"
    exit 1
}
$backendFull = $backendFull.Path
Write-Log "Resolved backend path: $backendFull"

# Detect backend type if auto
if ($BackendType -eq 'auto') {
    if (Test-Path (Join-Path $backendFull 'mvnw')) { $detected = 'maven' }
    elseif (Test-Path (Join-Path $backendFull 'gradlew')) { $detected = 'gradle' }
    elseif (Test-Path (Join-Path $backendFull 'build.gradle')) { $detected = 'gradle' }
    elseif (Test-Path (Join-Path $backendFull 'pom.xml')) { $detected = 'maven' }
    else { $detected = 'jar' }
    Write-Log "Auto-detected backend type: $detected"
    $BackendType = $detected
}

# Start backend in a new PowerShell window
if ($BackendType -eq 'maven') {
    $cmd = "Set-Location -LiteralPath '$backendFull'; if (Test-Path .\mvnw) { .\\mvnw spring-boot:run } else { mvn spring-boot:run }"
    Write-Log "Starting backend (Maven) in new window..."
    Start-Process -FilePath powershell -ArgumentList ('-NoExit','-Command', $cmd)
} elseif ($BackendType -eq 'gradle') {
    $cmd = "Set-Location -LiteralPath '$backendFull'; if (Test-Path .\gradlew) { .\\gradlew bootRun } else { gradle bootRun }"
    Write-Log "Starting backend (Gradle) in new window..."
    Start-Process -FilePath powershell -ArgumentList ('-NoExit','-Command', $cmd)
} elseif ($BackendType -eq 'jar') {
    if (-not $JarPath) {
        Write-Log "ERROR: BackendType=jar requires -JarPath parameter pointing to the jar file"
        exit 1
    }
    $jarFull = Resolve-Path -LiteralPath (Join-Path $backendFull $JarPath) -ErrorAction SilentlyContinue
    if (-not $jarFull) { Write-Log "ERROR: JAR not found: $JarPath"; exit 1 }
    $jarFull = $jarFull.Path
    $cmd = "Set-Location -LiteralPath '$backendFull'; java -jar '$jarFull'"
    Write-Log "Starting backend (jar) in new window..."
    Start-Process -FilePath powershell -ArgumentList ('-NoExit','-Command', $cmd)
} else {
    Write-Log "Unsupported backend type: $BackendType"
    exit 1
}

# Small delay to let backend start its output window
Start-Sleep -Seconds 1

# Start frontend in current window
$frontendPath = $scriptDir
Write-Log "Starting frontend (npm run dev) in current window from $frontendPath"
Set-Location -LiteralPath $frontendPath
Write-Log "Running: npm run dev"
# Use call operator so we stay in this shell and can see logs
& npm run dev
