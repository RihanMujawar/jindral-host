#!/bin/bash

# Move to the script directory
cd "$(dirname "$0")"

# Start a local HTTP server
python3 -m http.server 8000

# Open in browser (optional)
# xdg-open http://localhost:8000
