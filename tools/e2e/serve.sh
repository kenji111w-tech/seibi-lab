#!/bin/bash
curl -s -o /dev/null http://localhost:8771/ || (cd "$(dirname "$0")/../.." && nohup python3 -m http.server 8771 >/dev/null 2>&1 &) ; sleep 0.5
