# Solar Filament Segmentation (SFS)

CS 3338 — Group 1, Fall 2026

## Project Overview

Solar Filament Segmentation (SFS) is our proposed web platform for viewing H-alpha solar images, identifying individual solar filaments, and examining their shapes and changes over time. The dashboard is intended for students, solar researchers, and others studying solar activity.

Solar filaments are useful to study because some eruptions are associated with coronal mass ejections (CMEs). Better detection and visualization can help researchers review observations and investigate changes in filament structure. SFS is a research concept, not an operational CME prediction or warning system.

## Project Goals

- Display GONG solar observations or uploaded FITS/PNG images.
- Identify individual filaments and display their segmentation masks.
- Inspect filament IDs, areas, and other measurements.
- Compare timestamped images to examine filament movement and structural changes.
- Organize observations and results by user account.

## Design Snapshots

| Snapshot | Proposed Features |
|---|---|
| 1 | Single-image viewer and filament visualization |
| 2 | Sequence tracking and morphology analysis |
| 3 | Synchronized SOHO/LASCO imagery and potential eruption alerts |
| 4 | CSV/JSON telemetry export and alert history navigation |

Future work includes 3D reconstruction, magnetogram coupling, external notifications, and model retraining.

## Technology

- **Frontend:** React, JavaScript, Nginx; planned integrations include react-konva, Recharts, Socket.io client, and PapaParse.
- **API Gateway:** Node.js, Express; planned Socket.io integration.
- **Processing Service:** Python, FastAPI; planned scientific processing with OpenCV, astropy, Mask2Former, scikit-image, SciPy, sunpy, and hvpy.
- **Database:** PostgreSQL.
- **Containers:** Docker Compose with persistent database and shared upload volumes.

## Docker Component-Flow Demonstration

The Docker infrastructure demonstrates communication between the proposed system components. Solar segmentation, model inference, and user authentication are not implemented in this demonstration.

### Getting Started

With Docker Desktop running, open Terminal in the project directory:

```bash
cp .env.example .env
# Open .env and replace the example password with a local password.
docker compose config -q
docker compose up --build -d
docker compose ps
```

Open http://localhost:8080 and select **Check service flow**.

The test passes a request from the React/Nginx frontend to Express, checks PostgreSQL, writes a temporary JSON marker to the shared volume, and verifies that FastAPI can read it.

For a command-line check:

```bash
curl -X POST http://localhost:8080/api/flow-test
```

To inspect service logs:

```bash
docker compose logs --tail=80 frontend api inference db
```

To stop the services without deleting persistent volumes:

```bash
docker compose down
```

Do not commit the local .env file.

## Docker Verification

The local demonstration successfully returned a connectivity response, verified database connectivity and shared-volume access, and showed all four containers in a healthy state.

### Container Status

![Docker container status](docs/docker-containers.png)

### Service Connectivity

![Docker service flow](docs/docker-service-flow.png)

See the [Docker Testing Guide](DOCKER_TEST_GUIDE.md) for additional instructions.

## Project Documentation

- [Design Specification (PDF)](docs/Design-spec.pdf)
- [Design Specification (LaTeX)](docs/Design-spec.tex)
- [User Manual (PDF)](docs/User-Manual.pdf)
- [User Manual (LaTeX)](docs/User-Manual.tex)
- [Software Design Documents](docs/Software_Design_Documents/)
- [Software Requirement Specifications](docs/Software_Requirement_Specifications/)
- [Snapshot Objectives](docs/Snapshot-Objectives.tex)
- [Workflow Documentation](docs/Workflow/)
- [TestRail Documentation](docs/Testrail/)
- [Docker Compose Configuration](docker-compose.yml)

## Project Management

- [GitHub Repository](https://github.com/JChan86/CS3338-Final-Project)
- [Jira Workspace](https://cs-3338-fall-group-1.atlassian.net/)

## Team

| Member | Responsibilities |
|---|---|
| Jayden Luong | SDD and SRS |
| Salman Ali | Design Specification, README, Docker |
| Jasper Chan | Jira and Snapshot Objectives |
| Michael Joseph Buenagua | TestRail and workflow diagram |

## References

- [National Solar Observatory / GONG](https://gong2.nso.edu/)
- [Solar Filament Segmentation Challenge 2026](https://www.kaggle.com/competitions/filament-segmentation-2026/overview)
