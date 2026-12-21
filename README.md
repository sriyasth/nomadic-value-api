# nomadic-value-api

Minimal Express + TypeScript API. `GET /value` returns `{"success":true,"value":API_VALUE}`.

## Local
    npm install && npm run build
    API_VALUE=hello-world npm start
    curl localhost:3000/value

## Render
Build: `npm install && npm run build` · Start: `npm start` · Health check: `/health` · Env var: `API_VALUE`
