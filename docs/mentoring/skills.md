# Skill map

Seeded 2026-11-25 from Git history and earlier mentoring sessions. The S1 baseline assessment ([#19](https://github.com/ingenite/ops-portal/issues/19)) confirmed or corrected these levels in three parts: backend on 2026-12-01, SPA on 2026-12-03, and data and frontend follow-ups on 2026-12-13.

This tracked copy is updated at each sprint retro. Between retros, the working copy lives in the local mentor repo; see [Records](ops-portal.md#records).

## Levels

| Level | Meaning |
|---|---|
| — | Not started |
| exposed | Seen it explained or used; can't produce it yet |
| guided | Has done it with hints, a skeleton, or a provided solution |
| independent | Has done it solo (no hints beyond exact syntax) in a real change |
| explains | Can explain the behavior and tradeoffs without notes |

A level moves only with evidence: a commit, an issue, or a checkpoint from a dated session. Use the highest hint rung needed as a guide: H4 caps at guided; a solo milestone supports independent.

## C# language

| Skill | Level | Evidence | Notes |
|---|---|---|---|
| Classes, records, properties | guided | Models, contracts | |
| Nullable reference types (`?`, `!`) | guided | 2026-08-23, 2026-10-12 (CS8603) | |
| String interpolation and format specifiers | guided | 2026-08-23 | |
| Lambdas and delegates | guided | 2026-08-24 | Arrow functions in JS were the bridge |
| LINQ operators and predicates | guided | 2026-08-26 `SqlWorkItemStore`, 2026-12-08 warm-up, 2026-12-13 baseline | Leaned on T-SQL mental model at first. 2026-12-08: `IQueryable` vs `AsEnumerable()` (where the filter runs) gap. 2026-12-13: `GroupBy` translation right |
| `async`/`await` and `Task` | guided | Stores, clients, tests | |
| Exceptions: catch, filters, wrapping | guided | f3213ff, 2026-12-01 baseline | OCE filter distinction partial; covered again in later S1 sessions |
| Pattern matching and switch expressions | exposed | 2026-10-14 theory, 2026-10-17 analyzers, 2026-12-08 warm-up | 2026-12-08: non-exhaustive switch runtime behavior right; thought CS8509 blocks the build (it's a warning) |
| Generics | exposed | | |
| Interfaces for substitution | guided | `IWorkItemStore`, `IAtlassianAssetsClient` | |

## ASP.NET Core

| Skill | Level | Evidence | Notes |
|---|---|---|---|
| Controllers, routing, status codes | guided | Work Items API, 2026-12-01 baseline | 401/403 solid; `CreatedAtAction` Location header gap |
| Dependency injection and lifetimes | guided | 9322c4c, 2026-10-14, 2026-12-01 baseline | 2026-10-14: `IServiceScopeFactory` needed a solution. 2026-12-01: scope factory reason partial; "captive dependency" was new; per-request scope partial |
| Configuration, options, user secrets | guided | Atlassian options, README setup | Layered configuration precedence not yet covered (2026-12-13) |
| Hosted services and cancellation | guided | 9322c4c, f3213ff | |
| JWT bearer auth, claims, policies | guided | e05b3eb, b23b2b5, 2026-12-01 baseline | Policies solid; didn't know authentication middleware is added automatically, or how the Authority is used for signing keys |
| OpenAPI and Swagger | guided | a95370b | |
| Typed `HttpClient` integrations | guided | 1b87c96 | |
| Model binding and validation | exposed | 2026-12-01 baseline | Gap, then brief and predict drill (status code assisted) |

## EF Core and SQL

| Skill | Level | Evidence | Notes |
|---|---|---|---|
| DbContext, entities, keys, relationships | guided | Migrations, 1079c40, 2026-12-13 baseline | Optional FK right; `DeleteBehavior.Restrict` (delete fails on FK violation) gap |
| Migrations | guided | Three migrations, 2026-12-13 baseline | `migrations add` and `Down` right; model snapshot as the comparison baseline was new |
| Query tracking and `AsNoTracking` | guided | `SqlWorkItemStore`, 2026-12-01 baseline, 2026-12-13 baseline | Explained behavior and the misuse case correctly from memory. 2026-12-13: change-tracking outcome right; "snapshot" and "DetectChanges" new terms |
| T-SQL basics | independent | Prior experience, 2026-12-13 baseline | Confirmed: `GROUP BY` and missing groups |
| Indexes and query plans | — | | Data and reporting phase |
| Transactions and optimistic concurrency | — | | Write-back phase |

## Testing

| Skill | Level | Evidence | Notes |
|---|---|---|---|
| xUnit facts, theories, arrange/act/assert | independent | 2026-08-23 unhappy-path tests, 2026-10-14 theory refactor | Simple cases |
| `WebApplicationFactory` integration tests | guided | `OpsPortalApiFactory`, 2026-12-01 baseline | Believed controllers were mocked; corrected |
| Test doubles and fakes | guided | 4c503f5 | |
| Async coordination (`TaskCompletionSource`, `FakeTimeProvider`) | exposed | 2026-10-14 | Full solution needed |
| SQLite-backed data tests | guided | 8f4e3a7 | |
| Testcontainers / real SQL Server tests | — | | Ship phase |

## TypeScript and React

| Skill | Level | Evidence | Notes |
|---|---|---|---|
| JavaScript fundamentals | guided | Eloquent JavaScript labs, 2026-12-03 baseline, 2026-12-13 baseline | Rejection skipping code after `await` correct; reasoned correctly about captured values. 2026-12-13: object spread and property override order gap |
| TypeScript types and interfaces | guided | `models/`, 2026-12-13 baseline | String-literal union right; called `as` a cast, runtime erasure partial; `Partial<T>` gap |
| Components and props | guided | `WorkItemsList`, report view, 2026-12-13 baseline | Callback prop right; call site and lifting state up partial; `key` and reconciliation partial |
| State and updates (`useState`, updater functions) | exposed | `App.tsx`, 2026-12-03 baseline | Explained the concurrent-update race; "stale closure" was a new term. Lowered from guided by self-assessment |
| Effects and component lifecycle | exposed | `App.tsx`, 2026-12-03 baseline | Effects, mount/unmount, cleanup, and StrictMode double-run unclear; parked for Frontend phase. Lowered from guided by self-assessment |
| Forms and controlled inputs | guided | `CreateWorkItemForm`, 2026-12-13 warm-up | "Controlled input" term and behavior gap |
| Fetching, loading, and error states | guided | `api/`, 2026-12-03 baseline | Couldn't trace a failed create to the form's alert from memory |
| Vitest and Testing Library | guided | Component tests, 2026-12-08 warm-up | `getByRole` vs `getByTestId` gap |
| SPA authentication (keycloak-js) | guided | f80638e, 2026-12-03 baseline | Redirect and auth gate right; `updateToken` refresh right (401 named after prompting) |
| Dev server proxy and same-origin | exposed | 2026-12-03 baseline | Knew the Vite proxy; CORS implication was new, understood after brief |
| Client-side routing | — | | Frontend phase |

## HTML and CSS

| Skill | Level | Evidence | Notes |
|---|---|---|---|
| Semantic HTML | guided | Report table | |
| CSS layout (flexbox, grid) | — | | Frontend phase |
| Accessibility basics | exposed | Issue labels | |

## Delivery and tooling

| Skill | Level | Evidence | Notes |
|---|---|---|---|
| PowerShell toolmaking | independent | `OpsPortal.psm1` | Outside lesson scope; module retired (#5) |
| Git solo workflow, branches, PRs | guided | 2026-10-15 first PR | Prior GitLab MR experience |
| GitHub Actions | guided | a0dcd3d | |
| Docker and Compose | guided | `infra/compose.yaml` | |
| Package updates and vulnerability checks | guided | 9085ea3 | |
| Analyzers and formatting | guided | 54a3924 | |

## Design and engineering practice

| Skill | Level | Evidence | Notes |
|---|---|---|---|
| Layer boundaries (BFF) | guided | ADR 0001 | |
| Writing ADRs | exposed | ADR 0001 | |
| Estimating work | — | | Starts in restart sprint |
| Messaging, retries, idempotency | — | | Write-back phase |
| Service decomposition and data ownership | — | | Microservices phase |
