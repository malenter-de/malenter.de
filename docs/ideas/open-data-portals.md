# Idea: the open data portals haushalt, umwelt and wahlen

> **Status: idea, 2026-12-16 (Kyell).** Nothing built. Each portal becomes
> an application of its own, on its own subdomain and in its own
> repository (`AGENTS.md`, "The platform"); this file is where the idea
> waits until then.

## Two portals, one shape

| Portal | Holds |
|---|---|
| `haushalt.malenter.de` | The municipality's budget across every year: income and spending, by area and by year, today published only as PDF |
| `umwelt.malenter.de` | Environmental data that matters locally: waters and lake levels, drinking water, biodiversity, climate, and more as it is found |
| `wahlen.malenter.de` | Election results for Malente from 2020 on, every election at every level: municipal, district, state, federal, European; down to the polling district where published |

All three are the same kind of thing, and are built alike:

1. **An open data portal:** every dataset as files to download and through
   an API, with its source, its licence and its history.
2. **A clear presentation for residents:** charts and maps, and for every
   dataset where it comes from, what it measures and how to read it. A
   number without context helps no one.

The data is CC BY 4.0, the code AGPL-3.0 (the landing page's `README.md`).

## Modern APIs from the start

Easy to query is the point, for residents' tools, for research, for
other municipalities and for the municipality itself. Starting points,
to be decided when a portal is built:

- **REST with JSON, described by an OpenAPI document**, from which the
  reference pages and client code are generated. Filtering, paging and
  stable identifiers per dataset and per record.
- **Files** beside the API, for whoever wants everything at once: CSV for
  everyone, Parquet for analysis, GeoJSON for anything with a place.
- **Standards where they exist**, so that existing tools work without
  adapters:
  - time series from measuring stations (lake levels, weather):
    **OGC SensorThings API**;
  - geodata (sampling points, protected areas, habitats):
    **OGC API – Features**;
  - the catalogue of all datasets: **DCAT-AP.de** metadata, so the
    datasets can also be listed on GovData and the open data portal of
    Schleswig-Holstein.
- **Versioned:** a dataset keeps its earlier states; a correction is a
  new version, not a silent overwrite.
- **No sign-up for reading.** A key only if abuse ever forces rate
  limits.

## Where it runs

On sapling, the Hetzner VM (`~/code/infra/hetzner_cloud`), with a
subdomain each in the zone there. The source data and how it was fetched
are recorded like any dataset in `~/code/infra/datasets`.

## Open questions

- The budget: which years exist in which form, and whether the
  municipality would publish machine-readable data itself (then
  `haushalt` links there and retires, `AGENTS.md`, "Cooperation").
- The elections: the official results come from the municipality, the
  district's and the state's returning officers (Statistikamt Nord); which
  of them publish machine-readable files, and from which year on.
- The environment: which sources (the state's environment agency,
  water suppliers, the district, citizen science) and under which
  licences.
