# OpsPortal

> **Learning project — not production-ready.** OpsPortal is under active development.

## Project scope

OpsPortal models generic operations workflows using synthetic records and personal development environments. Employer systems, data, credentials, endpoints, and business logic are outside the project scope.

OpsPortal provides work item tracking and status reporting, with a server-side Atlassian Assets integration that synchronizes application records into a local SQL Server database.

OpsPortal is my approach to learning new languages, frameworks, and software development concepts through practical work. Work proceeds in small, reviewable steps: understand the behavior, question assumptions, make a change, and verify the result. Documentation records decisions and known limitations; issues track remaining work.

AI serves as a mentor or tutor to explain concepts, discuss tradeoffs, and review work. My goal is to write more than 80% of the code myself, with an emphasis on understanding and maintaining what I build. I review AI-generated code and documentation before including it, and work through unfamiliar material until I can explain the behavior and maintain the result.

## Goals

- Build a single-page application that reads and updates data through REST APIs.
- Build a reporting experience backed by a relational database.
- Practice a clean separation between browser, API, external integrations, and database access.
- Learn an end-to-end development workflow: planning, implementation, testing, containers, CI, and release.

## Current architecture

- **Frontend:** React and TypeScript single-page application
- **Backend:** ASP.NET Core Web API
- **Database:** SQL Server running locally in Docker
- **External services:** Live Atlassian Assets API in a personal development environment containing synthetic application records; local provider fakes for automated tests
- **Background processing:** Optional application synchronization in the API host, with shared coordination for manual and scheduled runs
- **Identity:** Keycloak OIDC sign-in, JWT bearer authentication, and API-enforced Reader/Admin authorization
- **Tests:** Frontend unit tests and backend API/unit tests

## Implemented features

- Work Items API and React interface for listing, creating, deleting, and updating work item status.
- SQL Server persistence through Entity Framework Core.
- Server-side Atlassian Assets integration for importing application records from a personal development environment with fake data.
- Repeatable application synchronization that preserves local identity, updates descriptive fields, and records the last successful refresh time for each imported record.
- Applications API for reading the stored copy and requesting manual synchronization. Stored reads do not depend on a successful provider request.
- Optional background synchronization with an initial run and a five-minute interval. Manual and background runs share overlap protection within one API process.
- Background synchronization logs recoverable HTTP, JSON, database, and non-shutdown cancellation failures, then retries on the next scheduled run. Shutdown cancellation releases the gate without logging an error.
- Applications view in the React interface, listing stored records with their last sync time.
- Optional application associations when creating work items, validated against the configured workspace. The Work Items view shows the linked application.
- Database-backed status-count report displayed in a semantic table.
- Navigation between Work Items, Reporting, and Applications. Opening Reporting fetches current counts.
- Loading and error handling for frontend data requests.
- Interactive API documentation through Swagger UI.
- Backend API tests and frontend component tests, including report loading and display of zero counts.
- Keycloak SPA sign-in and access-token refresh before Work Items, Reporting, and Applications requests.
- API authorization policies: Reader/Admin access for reads and Admin-only access for work item mutations and application synchronization.
- Authorization integration tests for all eight endpoints, including proof that denied sync requests do not call the external provider.

The application import currently reads one bounded provider page and retains
stored records absent from later responses. The
[learning roadmap](docs/roadmap.md) describes these milestones and remaining work.

## Planned features

See the [learning roadmap](docs/roadmap.md) for the sequence, learning objectives, and open design choices.

## Local Development

The instructions provided below are for Windows. Use Windows PowerShell or PowerShell v7.

### Prerequisites

For Windows, pre-reqs are available through `winget`. Installs latest version of each package.

> Once the repo is cloned locally, all commands should be run from the project root, e.g. `C:\repos\ops-portal`, unless specified otherwise.

```
# dotnet SDK and NodeJS
winget install Microsoft.DotNet.SDK.11
winget install OpenJS.NodeJS

# Git and GitHub CLI, if not already installed
winget install Git.Git
winget install GitHub.cli

# Install Windows Subsystem for Linux (wsl) -- requires Administrator rights
wsl --install

# Restart after installing WSL
## Restart-Computer; shutdown /r /t 0

# Docker - requires accepting EULA, sign-in to Docker is not required
winget install Docker.DockerDesktop
docker desktop start
```

### Clone Repo

> Executed from the parent dir where you'd like the project, e.g. Run in `C:\repos` yields `C:\repos\ops-portal`.

```
# Authenticate GitHub CLI then clone. Use default options.
gh auth login
gh repo clone ingenite/ops-portal
```

### Env Variables

Open `infra/.env.example`, replace the placeholder values with your own. Save as `infra/.env`.

`MSSQL_SA_PASSWORD` must meet [these password requirements](https://learn.microsoft.com/en-us/sql/linux/quickstart-install-docker).  Reusing an existing volume need the passwords already set in SQL Server. Changing the passwords in `infra/.env` does not rotate them.

### Docker

```
# Start docker if not already running
docker desktop start

# Add MSSQL and Keycloak containers
docker compose --file infra/compose.yaml up --pull always -d
```

### DotNet

> Run `dotnet` commands from `src/OpsPortal.Api/`

```
# Restore repo-local EF Core
dotnet tool restore

# Add user-secrets; replace any placeholder values and brackets, noted in this format: [ChangeThisPassword]
dotnet user-secrets set "ConnectionStrings:OpsPortalDatabase" "Server=localhost,1433;Database=OpsPortal;User Id=sa;Password=[TheSamePasswordInEnvFile];TrustServerCertificate=True"

# ApplicationSync requires a valid Atlassian workspace
dotnet user-secrets set "ApplicationSync:Enabled" "false"

# Atlassian values must be set, can be placeholders if ApplicationSync:Enabled = false
dotnet user-secrets set "Atlassian:CloudId" "optional-cloud-guid"
dotnet user-secrets set "Atlassian:WorkspaceId" "optional-workspace-guid"
dotnet user-secrets set "Atlassian:Email" "EmailAssociatedWithToken@fake.fake"
dotnet user-secrets set "Atlassian:ApiToken" "optional-api-token"
dotnet user-secrets set "Atlassian:ApplicationsAqlQuery" "objectType = Application"
dotnet user-secrets set "Atlassian:ApplicationsMaxResults" 25

# Keycloak - values configured in compose.yaml and imported config
dotnet user-secrets set "Api:Authority" "http://localhost:8081/realms/opsportal"
dotnet user-secrets set "Api:Audience" "opsportal-api"

# Create database and apply EF migrations
dotnet ef database update

# Build, run tests, and start
dotnet build
dotnet test ../../tests/OpsPortal.Api.Tests
dotnet run --launch-profile http
```

### Node

> Run `node` and `npm` commands from `src/OpsPortal.Web/`

**Note:** `npm` can resolve to `npm.ps1` in PowerShell and may be blocked by execution policy. Use `npm.cmd` if you have issues with the alias.

```
# Install dependencies locally
npm install

# Build, run tests, and start
npm run build
npm run test
npm run dev
```

### Local URLs and Users

- [OpsPortal](http://localhost:5173)
  - Users: `opsreader` and `opsadmin`
  - Imported with password: `password`
  - Passwords can be changed in the Keycloak Admin Console.
- [Keycloak Admin Console](http://localhost:8081/admin)
  - Admin user is the value from `KC_BOOTSTRAP_ADMIN_USERNAME` in `infra/.env`.
  - Corresponding password is the value from `KC_BOOTSTRAP_ADMIN_PASSWORD`.
  - Change user password: **Manage Realms > opsportal > Users > Select user > Credentials > Reset Password**
- [Swagger UI](http://localhost:5096/swagger)
  - Click **Authorize** on the main page, and **Authorize** in the modal section for **Keycloak**. `client_secret` is not required.

## License

OpsPortal is licensed under the [MIT License](LICENSE).