# Moving to Google Cloud and Vertex AI

The applications belong to Gary Banks. They are his own work on his own accounts, they connect to no
enterprise system, and nothing in this plan depends on one.

## Decisions, 2026-11-28

| Question | Decision |
| --- | --- |
| Where | Separate Google Cloud deployments in Gary's own account; Railway stays live |
| What | Three services (below), moved first and combined later |
| Data | Google gets its own copies. Until a switch is decided, edits are made on Railway only |
| Access | Private, only Gary, while testing |
| AI | Vertex AI for Ask and search, switched on only after Gary has compared answers side by side |

## The three services

| Service | Repository and branch | What it is |
| --- | --- | --- |
| One DHS People, Access and Culture | `one-dhs-pac`, `main` | Front door with One DSD inside it. Has its own Dockerfile |
| One DSD People, Access and Culture | `one-dhs-pac`, `dsd/approved-20261121` (`PAC_UNIT=dsd`) | The standalone front door |
| The original One DSD app | `one-dsd-people-access-culture`, `main` | Supplies the pages the other two do not have yet, including the Rise courses |

Both front doors forward unknown pages to `DHS_DSD_ZONE_ORIGIN`. On Google Cloud that setting points
at the Google copy of the third service, never at Railway.

**Combining later.** Moving the third service's pages into the two front doors ends the dependency.
A date for that is set once all three run on Google, so that "later" does not become never.

The new app's search stores 1536-number embeddings from OpenAI. Google's embedding model can produce
the same size, so the database column stays, but the content must be processed once more.

**Nothing in Google Cloud has been created, and nothing here has been spent.** Every step that costs
money is marked, and none is taken without the owner's explicit yes naming that step.

## Where things run today

Read from the live Railway configuration and from the code, not assumed.

| Piece | Today |
| --- | --- |
| The application | Next.js on Node 24, on Railway, built from `main`, serving on port 8080 |
| Records | PostgreSQL, reached through several connection settings |
| Media and release assets | S3-style storage buckets; about 7,700 assets are restored from one during every build |
| Ask | OpenAI, through an API key |
| Other language models | Gemini through an API key in two features; several other provider keys are configured |
| Search | A small embedding model that runs inside the application. No outside service, no cost |
| Voices | Recorded on the owner's own machine and shipped as audio files |
| Scheduled work | A database job that calls the application once a day |

The application already runs with nothing durable on local disk, which is what Cloud Run requires.

## What Google Cloud replaces it with

| Piece | On Google Cloud | Why |
| --- | --- | --- |
| The application | **Cloud Run** | Runs a container, scales with use, no servers to keep |
| Building it | **Cloud Build** and **Artifact Registry** | Builds the container from `main` and stores it |
| Settings and keys | **Secret Manager** | About 80 values; none belong in a file |
| Media and assets | **Cloud Storage** | It answers the same S3-style requests the code already makes, so this is settings, not a rewrite |
| Records | **Cloud SQL for PostgreSQL** | Moved last. See the order below |
| Ask | **Vertex AI, Gemini** | The key is replaced by the service's own identity, and the questions stay inside the project |
| Scheduled work | **Cloud Scheduler** | Calls the same address the database job calls now |

**Three things deliberately do not move to a Google service.**

- **The original app's search embeddings stay inside the application.** They cost nothing and nothing leaves the service.
  Moving them to Vertex would mean re-embedding about 13,000 documents, paying per call, and changing
  the saved vector format, for something that already works.
- **Voices stay recorded locally.** The standing rule is no stock voices, and Google's standard
  text-to-speech is stock voices.
- **Retrieval stays the application's own.** It carries the audit, eligibility and privacy rules. A
  managed search product would have to be taught all of them again.

## The order, and why

Each step leaves Railway running and can be undone by pointing back at it.

1. **The application on Cloud Run, using the existing database and storage.** No data moves. A second
   copy of the site runs at a new address and is compared with the live one.
2. **Storage to Cloud Storage.** Copy, verify by checksum, then switch the settings.
3. **Ask on Vertex**, behind a setting, checked against a fixed set of questions before it replaces
   OpenAI. Ask has to reason, not pattern-match, so it is compared on answers, not on speed.
4. **The database to Cloud SQL.** Last, because it is the riskiest step and the only one that is hard
   to undo.
5. **The public address moves**, and the Railway services are retired.

## What is already prepared in the repository

- **`deploy/google/Dockerfile`** and its ignore list. Cloud Run needs a container, and Railway never
  used one. It must stay out of the repository root, or Railway builds from it and the deploy fails.
 
  **This file has not been built**: Docker is not installed on the machine it was written on. The
  first build is a test of it.
- **The startup check knows about Cloud Run.** `scripts/verify-clone-agent-pilot.mjs` lets the
  application start only in services the owner has authorized. It now recognizes a Cloud Run service
  by name, as `cloud-run:<name>`. **None is authorized yet.** When the service exists, the owner adds
  one line with its exact public address. It also refuses a Cloud Run start that expects a disk.
- **Two safeguards refuse rather than run wrong.**
  - *Request limits.* On an unrecognized platform the limiter filed every visitor under one shared
    identity, so one person reaching a limit would have throttled everyone, silently. On Cloud Run it
    now refuses until the trusted address is configured.
  - *Changes from the browser.* Without a configured public address, a Cloud Run service refuses a
    change rather than trusting the address the request claims.
- Tests cover all of the above.

## Not yet known, and how each is settled

- **Which forwarded address Cloud Run can trust.** The limiter needs each visitor's real address.
  Google's published material was clear for a service behind a load balancer and not for a service
  reached directly at its own address. This is settled by a throwaway test service that prints the
  headers it receives, with a forged header sent to it. The limiter's Google mode is written from
  what that shows, not from a guess. Cost: cents.
- **Whether the container builds.** See above. The build also needs a machine with more than 6 GB of
  memory, because the Next.js build asks for that much.
- **Whether the build reads the database.** On Railway every setting is present during the build. The
  container build is given the same settings, mounted for the build step only and never written into
  the image.
- **Which Gemini model.** Chosen at setup against the fixed question set, not named here.
- **Other places the code names Railway.** Media folders and one upload route read Railway's disk
  settings. With media in a bucket they should be unused; that is checked on the first Cloud Run copy.

## Only the owner can do these

1. **Create the Google Cloud account and its billing.** Payment details are the owner's to enter.
2. **Set a budget with alerts before anything else exists.** A budget alerts; it does not stop
   spending. Suggested alerts at 50%, 90% and 100% of the monthly figure the owner chooses.
3. **Install the Google Cloud command-line tool** and sign in. It is not on this machine.
4. **Say yes to each billable step**, by name.

## Cost

**These are estimates to be confirmed in Google's pricing calculator before anything is created.**
They are here so the size of the decision is visible, not as quotes.

| Item | Rough monthly cost |
| --- | --- |
| Cloud Run, one application kept warm | $20 to $120, depending on how idle time is billed |
| Cloud Build | A few dollars; each build is minutes on a larger machine |
| Cloud Storage for the application's assets | A few dollars |
| Secret Manager, Scheduler, Artifact Registry | Under $5 together |
| Cloud SQL, small instance | $50 to $70; about double with high availability |
| Vertex AI for Ask | By use. Depends on the model and the number of questions |

Two applications roughly double the Cloud Run line. Steps 1 to 3 can run for weeks without Cloud SQL,
since the existing database stays in use.

## A separate benefit: the laptop

About 90 GB of media folders and the rebuild handoff are on the laptop because nothing else holds
them. Cloud Storage's archive class costs roughly a tenth of a cent per gigabyte a month, so about ten
to fifteen cents a month for all of it. Two conditions: archive storage charges to read data back and
has a minimum storage period, so it suits files that are kept, not files that are used. This can be
done as soon as the account exists, independently of everything above, and it is what makes clearing
the laptop safe.

## The original app on Google (`one-dsd-pac-zone`)

The step-by-step setup for all three services is in the One DHS repository,
`deploy/google/README.md`. This app's own settings, found by tracing every path Ask takes:

| Setting | Value |
| --- | --- |
| `AI_PROVIDER`, `VERTEX_PROJECT` | `vertex`, the project ID |
| `PAC_CLONE_AGENTS`, `PAC_GENERATIVE_PILOT` | `on` (without them Ask does not answer) |
| `PAC_TRUSTED_PROXY` | `google-private`, **only while the service is private** |
| `PAC_STORE`, `PAC_RUNTIME_RECORDS` | `postgres` |
| `PAC_PUBLIC_MEDIA_STORE` | `bucket`, with the four `PAC_MEDIA_BUCKET_*` values |
| `PAC_RUNTIME_DATABASE_URL`, `PAC_OWNER_DATABASE_URL` | the Google database |
| `PAC_PUBLIC_ORIGIN` | the exact address the service is reached at |
| `PAC_OWNER_KEY`, `PAC_RATE_LIMIT_SECRET` | new values, at least 32 characters |
| `NEXT_PUBLIC_DHS_AGENCY_ZONE` | `1` at build and run, with the two front-door origins |

The startup check needs one line naming the Cloud Run service and its address before it will start
(`scripts/verify-clone-agent-pilot.mjs`).

**What changes on Google, on purpose.** Only Ask uses Vertex. Research, the consultant tools, spoken
questions and attachment reading are off. No other AI company is used as a fallback. The outside
answer checker that runs on Railway is not used, so Google answers do not get that second review.

**Before anyone else is let in:** replace `google-private` with a real per-visitor address, proven by
a test on the live service.

