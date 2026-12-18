# Docker flow check

Run these steps from the folder that contains `docker-compose.yml`. Docker Desktop must be open.

1. `cp .env.example .env`
2. Edit `.env` and replace `CHANGE_THIS_TO_A_LOCAL_PASSWORD` with a local password (letters and digits are easiest).
3. `docker compose config -q`
4. `docker compose up --build -d`
5. `docker compose ps`
6. In a browser, open http://localhost:8080 and press **Check service flow**.
7. Save screenshots of the `docker compose ps` output and the results displayed in the browser.
8. Run `docker compose down` when finished.

A successful browser response should show the database as `connected`, the shared upload volume as `verified`, and a FastAPI inference-placeholder response. Fields stating that authentication and solar segmentation are not implemented should remain `false`.

If anything fails, collect:

```bash
docker compose ps
docker compose logs --tail=80 frontend api inference db
```

## Verification record

| Check | Result | Evidence |
|---|---|---|
| Compose configuration parses | Not yet run | |
| Four services start | Not yet run | |
| Frontend loads on localhost:8080 | Not yet run | |
| PostgreSQL query succeeds | Not yet run | |
| Shared-volume file is read | Not yet run | |
| FastAPI returns a response | Not yet run | |

Record actual results after running the test. This demonstrates infrastructure connectivity, not trained-model behavior.
