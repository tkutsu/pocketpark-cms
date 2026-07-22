# PocketPark CMS

Content service of PocketPark, a real-time geospatial platform for park navigation and environmental education (MSc thesis, Technical University of Crete). Live platform: **[pocketpark.themi.dev](https://pocketpark.themi.dev)**.

It's a Strapi + MariaDB backend exposing REST and GraphQL APIs that the [frontend app](https://github.com/tkutsu/pocketpark-app) consumes.

## Content model

Parks contain places, which contain activities. On top of that there are taxa, observations, teams, comments and commentaries, processes, and metadata, all modeled as Strapi content types under `src/api/`. There's also a small extension to `users-permissions` that adds a safe `PUT /users/me` so a user can update only their own record.

## Architecture

One of three services:

- [pocketpark-app](https://github.com/tkutsu/pocketpark-app): Next.js + Leaflet frontend
- pocketpark-cms (this repo): Strapi + MariaDB content service
- [pocketpark-realtime](https://github.com/tkutsu/pocketpark-realtime): Socket.io + Redis live-geolocation service

## Stack

Strapi, Node.js, MariaDB, GraphQL. Runs on pm2 + nginx on a self-managed VPS.

## About this repo

Public mirror of the private development repo (2021–2024). Credentials and keys come from environment variables (`config/*.js`); nothing sensitive is committed.
