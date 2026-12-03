AR CONCEPT CARDS - DOCKER

Requirements:
- Docker Desktop installed and running on Windows.

Run:
1. Extract this ZIP file.
2. Open PowerShell in the extracted ar-concept-cards folder.
3. Run: docker compose up --build -d
4. Open: http://localhost:8080

Stop:
   docker compose down

Notes:
- The container uses Nginx to serve the existing static WebAR files.
- A-Frame and MindAR are loaded from their existing CDN links in index.html.
- The MindAR target file is targets.mind.
- Camera access on localhost is permitted by modern browsers as a secure context.
- For access from another device, use an HTTPS deployment such as GitHub Pages; plain HTTP on a LAN IP may not permit camera access.
