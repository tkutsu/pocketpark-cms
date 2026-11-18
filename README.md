# PocketPark CMS

The content backend of PocketPark, a map app for finding your way around parks
and learning about what lives in them. I built it for my MSc thesis at the
Technical University of Crete, and it's live at
[pocketpark.themi.dev](https://pocketpark.themi.dev).

It's Strapi on MariaDB, with REST and GraphQL APIs that the
[frontend](https://github.com/tkutsu/pocketpark-app) reads from.

## What's in it

Parks contain places, and places contain activities. Around those sit taxa,
observations, teams, comments and commentaries, processes and metadata, each a
Strapi content type under `src/api/`. There's also a small extension to
`users-permissions` that adds `PUT /users/me`, so people can edit their own
account and nobody else's.

## The other services

- [pocketpark-app](https://github.com/tkutsu/pocketpark-app) is the Next.js and
  Leaflet frontend.
- [pocketpark-realtime](https://github.com/tkutsu/pocketpark-realtime) is the
  Socket.io and Redis service for live positions.

## Stack

Strapi, Node.js, MariaDB and GraphQL, running under pm2 behind nginx on a VPS I
look after myself.

## About this repo

It's a public copy of the private repo I worked in from 2021 to 2024.
Credentials and keys come from environment variables (see `config/*.js`), so
there's nothing secret in here.
