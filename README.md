# SkillSwap Backend

A simple **Node.js + Express** backend for SkillSwap. Stores skills people **offer** and **want**, supports **search**, and persists data to `data.json`.

## Endpoints

- `GET /` — health check + list of endpoints
- `GET /skills` — all skills
- `GET /skills/offered` — items where `type` is `Offer`
- `GET /skills/wanted` — items where `type` is `Want`
- `GET /skills/search?q=java` — case-insensitive search by `name`
- `POST /skills` — add a skill  
  Body JSON:
  ```json
  { "name": "JavaScript", "type": "Offer", "user": "Jane Doe" }
  ```
- `DELETE /skills/:id` — delete a skill by id

## Quick Start

```bash
npm install
npm run dev   # auto-reload with nodemon
# or
npm start     # run with node
```

Server runs at: `http://localhost:5000`

## Notes
- Data persists in `data.json` at the project root.
- `type` must be exactly `Offer` or `Want`.
