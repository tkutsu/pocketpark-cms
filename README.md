# PocketPark — CMS

Content service of **PocketPark**, a real-time geospatial platform for park navigation and environmental education (MSc thesis, Technical University of Crete). Live platform: **[pocketpark.themi.dev](https://pocketpark.themi.dev)**.

Strapi + MariaDB, exposing REST and GraphQL APIs consumed by the [frontend app](https://github.com/tkutsu/pocketpark-app).

## Content model

Parks → places → activities, plus taxa, observations, teams, comments/commentaries, processes, and metadata — modeled as Strapi content types under `src/api/`. Includes a small extension to `users-permissions` adding a safe `PUT /users/me` (users may update only themselves).

## Architecture

Part of a three-service system:

- [**pocketpark-app**](https://github.com/tkutsu/pocketpark-app) — Next.js + Leaflet frontend
- **pocketpark-cms** (this repo) — Strapi + MariaDB content service
- [**pocketpark-realtime**](https://github.com/tkutsu/pocketpark-realtime) — Socket.io + Redis live-geolocation service

## Stack

Strapi · Node.js · MariaDB · GraphQL · pm2 + nginx on a self-managed VPS

## About this repo

Public mirror of the private development repository (2021–2024). All credentials/keys come from environment variables (`config/*.js`); nothing sensitive ships in the repo.
