#!/usr/bin/env bash
# Start backend + frontend (macOS/Linux)
# Usage: ./scripts/start-dev.sh [--backend-path PATH] [--backend-type auto|maven|gradle|jar] [--jar-path PATH]

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_PATH="$SCRIPT_DIR/../backend"
BACKEND_TYPE="auto"
JAR_PATH=""

# parse args
while [[ "$#" -gt 0 ]]; do
  case "$1" in
    --backend-path)
      BACKEND_PATH="$2"; shift 2;;
    --backend-type)
      BACKEND_TYPE="$2"; shift 2;;
    --jar-path)
      JAR_PATH="$2"; shift 2;;
    *) shift;;
  esac
done

echo "[start-dev] backend path: $BACKEND_PATH"

# detect
if [ "$BACKEND_TYPE" = "auto" ]; then
  if [ -f "$BACKEND_PATH/mvnw" ] || [ -f "$BACKEND_PATH/pom.xml" ]; then
    BACKEND_TYPE=maven
  elif [ -f "$BACKEND_PATH/gradlew" ] || [ -f "$BACKEND_PATH/build.gradle" ]; then
    BACKEND_TYPE=gradle
  else
    BACKEND_TYPE=jar
  fi
  echo "[start-dev] auto-detected backend type: $BACKEND_TYPE"
fi

# start backend in new terminal window
if [ "$BACKEND_TYPE" = "maven" ]; then
  if [ -f "$BACKEND_PATH/mvnw" ]; then
    (cd "$BACKEND_PATH" && ./mvnw spring-boot:run) &
  else
    (cd "$BACKEND_PATH" && mvn spring-boot:run) &
  fi
  echo "[start-dev] started backend (maven)"
elif [ "$BACKEND_TYPE" = "gradle" ]; then
  if [ -f "$BACKEND_PATH/gradlew" ]; then
    (cd "$BACKEND_PATH" && ./gradlew bootRun) &
  else
    (cd "$BACKEND_PATH" && gradle bootRun) &
  fi
  echo "[start-dev] started backend (gradle)"
elif [ "$BACKEND_TYPE" = "jar" ]; then
  if [ -z "$JAR_PATH" ]; then
    echo "[start-dev] ERROR: --jar-path required for jar backend type"; exit 1
  fi
  (cd "$BACKEND_PATH" && java -jar "$JAR_PATH") &
  echo "[start-dev] started backend (jar)"
else
  echo "[start-dev] Unsupported backend type: $BACKEND_TYPE"; exit 1
fi

# wait a bit
sleep 1

# start frontend in foreground
cd "$SCRIPT_DIR/.."
echo "[start-dev] Starting frontend (npm run dev) in current shell"
npm run dev
