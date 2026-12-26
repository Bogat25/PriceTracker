<div align="center">

<a href="https://price-tracker.gavaller.com"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/logo-dark.svg"><img src="docs/images/logo-light.svg" alt="Price Tracker logo" width="96"></picture></a>

# Price Tracker

**Is today's price really a good one?**<br>
Daily grocery prices from Hungarian webshops, with full price history, comparison between stores and e-mail alerts.

[![CI](../../actions/workflows/ci.yml/badge.svg?branch=master)](../../actions/workflows/ci.yml)
[![Stores: Tesco and Auchan](https://img.shields.io/badge/stores-Tesco%20%7C%20Auchan-1553ab?style=flat-square)](docs/stores.md)
[![Languages: Hungarian and English](https://img.shields.io/badge/language-HU%20%7C%20EN-1553ab?style=flat-square)](https://price-tracker.gavaller.com)
[![License: BSD 3-Clause](https://img.shields.io/badge/license-BSD%203--Clause-008272?style=flat-square)](LICENSE)

[![Open Price Tracker](https://img.shields.io/badge/Open_Price_Tracker-1553ab?style=for-the-badge)](https://price-tracker.gavaller.com)
[![Get the browser extension](https://img.shields.io/badge/Get_the_browser_extension-008272?style=for-the-badge)](#browser-extension)

<a href="https://price-tracker.gavaller.com"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.webp"><img src="docs/images/home-light.webp" alt="The Price Tracker home page with the search box and today's best discounts" width="900"></picture></a>

</div>

Price Tracker collects every product and price from the **Tesco** and **Auchan** webshops once a day. It keeps the history, links the same product in both shops by its barcode, and sends you an e-mail when something you watch gets cheaper. It is free, has no ads, and you only need an account for alerts.

| 43,702 products | 6,048 in both stores | Every day since May 2026 |
|:---:|:---:|:---:|
| 26,095 from Tesco and 17,607 from Auchan | matched by barcode | regular, promo and card prices |

<p align="center"><sub>Figures from 2026-12-26. The <a href="https://price-tracker.gavaller.com/statistics">analytics page</a> has today's.</sub></p>

## What you can do with it

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/images/product-light.webp"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/product-dark.webp"><img src="docs/images/product-light.webp" alt="A product page with the best price, a price history chart and the price alert form"></picture></a>
      <h3>See the real price history</h3>
      <p>One page for each product, with the best price now, the lowest and highest price so far, and a chart for every store. Regular, promo and loyalty card prices are kept apart.</p>
    </td>
    <td width="50%" valign="top">
      <a href="docs/images/search-light.webp"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/search-dark.webp"><img src="docs/images/search-light.webp" alt="Search results for coffee with the prices of both stores on each card"></picture></a>
      <h3>Search by words or by meaning</h3>
      <p>Search combines exact words with a language model, so typos and descriptions work too. Each result shows the price in every store, the cheapest first.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/images/deals-light.webp"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/deals-dark.webp"><img src="docs/images/deals-light.webp" alt="The deals page with the biggest discounts of the day"></picture></a>
      <h3>Find today's deals</h3>
      <p>The biggest discounts of the day from the stores you choose. If you are signed in, you also get suggestions based on the products you watch.</p>
    </td>
    <td width="50%" valign="top">
      <a href="docs/images/analytics-light.webp"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/analytics-dark.webp"><img src="docs/images/analytics-light.webp" alt="The analytics page comparing Tesco and Auchan by price index and category"></picture></a>
      <h3>Compare the stores</h3>
      <p>Which store is cheaper, and in which category? The comparison uses only the products that both stores sell.</p>
    </td>
  </tr>
</table>

<p align="center"><sub>Click any screenshot to see it full size.</sub></p>

**Price alerts** work for one store or for both. Set a target price or a percentage, and you get an e-mail when the price reaches it.

## Browser extension

The extension shows the price history right on the product pages of Tesco Hungary, and you can set an alert there too. It uses the same account and the same alerts as the website.

<div align="center">

[![Chrome](https://img.shields.io/badge/Chrome-1553ab?style=for-the-badge)](https://chromewebstore.google.com/detail/tesco-price-tracker/ogplfheldabgaoplofjndmbgfgpgplba)
[![Edge](https://img.shields.io/badge/Edge-1553ab?style=for-the-badge)](https://microsoftedge.microsoft.com/addons/detail/tesco-price-tracker/hmackcokbogndgnjhicbkbmefmpmlbin)
[![Firefox](https://img.shields.io/badge/Firefox-1553ab?style=for-the-badge)](https://addons.mozilla.org/firefox/addon/tesco-price-tracker/)

<picture><source media="(prefers-color-scheme: dark)" srcset="ExtensionImages/panel-en-dark.png"><img src="ExtensionImages/panel-en-light.png" alt="The extension panel with price tiles, a price history chart and an alert form" width="800"></picture>

</div>

How to build it and load it from source: [extension/README.md](extension/README.md).

## How it works

```mermaid
flowchart LR
    shops["Tesco and Auchan<br>webshops"] -->|once a day| sched["Schedulers<br>one per store"]
    sched --> mongo[("MongoDB<br>products, prices, alerts")]
    mongo --> vec["Vectorizer +<br>embedding service"]
    vec --> qdrant[("Qdrant<br>vectors")]
    mongo --> api["API"]
    qdrant --> api
    api --> web["Website"]
    api --> ext["Browser extension"]
    mongo --> alerts["Alert service"]
    alerts --> mail["E-mail"]
```

1. **Collect.** Each store has its own scheduler. It reads the whole catalogue once a day and tries again if a day is not complete.
2. **Link.** The barcode connects the same product in different shops, so one page can show both prices.
3. **Index.** New and changed products get a vector from `multilingual-e5-small`, which makes search by meaning possible.
4. **Notify.** The alert service compares the new prices with the alerts and sends the e-mails.

Every store is equal in the code. A store can be switched off without a new deploy, and [adding one](docs/stores.md) means writing an adapter for it.

| Part | Built with |
|---|---|
| Website | Angular, Tailwind CSS, daisyUI, Chart.js, nginx |
| Services | Python, FastAPI |
| Data and search | MongoDB, Qdrant, `multilingual-e5-small` |
| Accounts | Keycloak (OpenID Connect) |
| Extension | Manifest V3 for Chrome, Edge and Firefox, no framework |
| Delivery | Docker Compose, GitHub Actions, GHCR, Portainer |

The services, the data model and the daily run are described in [docs/architecture.md](docs/architecture.md).

## Development

You need Python 3.12, Node.js 22 and, for the integration tests, Docker.

```bash
git clone https://github.com/Bogat25/PriceTracker.git
cd PriceTracker

# Services: the unit tests need nothing running
python -m pip install -r requirements.txt
python -m pytest -q

# Website
cd frontend
npm ci --legacy-peer-deps
npm test -- --watch=false
npm run build
cd ..

# Browser extension: tests, then packages in extension/dist
node --test tests/*.test.cjs
node extension/build.js
```

<details>
<summary><b>Integration tests with a real database</b></summary>
<br>

They need a MongoDB and are skipped without one. They use their own database, `tesco_tracker_integration`, and never touch the one in your configuration.

```bash
docker run -d --name price-tracker-test-db -p 127.0.0.1:27017:27017 mongo:8
python -m pytest -q -m integration tests/integration
docker rm -f price-tracker-test-db
```

</details>

<details>
<summary><b>Running the whole stack</b></summary>
<br>

[`docker-compose.yml`](docker-compose.yml) is the production stack. It runs behind a shared gateway and opens no ports on the host, so `docker compose up` alone does not give you a local website. To run it on its own you need to:

- copy `.env.example` to `.env` and use the standalone addresses that its comments give for `TESCO_API_UPSTREAM`, `ALERTS_API_UPSTREAM` and `AUTH_UPSTREAM`
- create the external networks `public_ingress`, `admin_ingress`, `gavaller-backend-internal` and `tesco-internal`
- publish a port of the `frontend` service in your own Compose override file

The database is empty at first. Products appear after the first daily run, and search by meaning works after the vectorizer has processed them. Until then search uses words only. The commands for operating the stack are in [docs/deployment.md](docs/deployment.md).

</details>

## Documentation

| Document | What is in it |
|---|---|
| [Architecture](docs/architecture.md) | Services, data model, the daily run, the path of a request |
| [Stores](docs/stores.md) | How to add a store, with Auchan as the example, and the store switches |
| [Semantic search](docs/semantic-search.md) | The model, indexing, how the two searches are combined |
| [Search evaluation](docs/search-eval.md) | Measured search quality |
| [Recommendations](docs/recommendations.md) | What is suggested and why |
| [Security](docs/security.md) | Trust boundaries, database accounts, sign-in |
| [Deployment](docs/deployment.md) | CI, images, rollback and runbooks |
| [Decisions](docs/adr/) | The reasons behind the design, one page each |
| [Store research](docs/store-spike.md) | Why Auchan was the second store |
| [Upgrade plan](docs/upgrade-plan.md) | How the Tesco-only version became a multi-store one |
| [Manual test plan](docs/manual-test-plan.md) | What a person checks in a browser |

<details>
<summary><b>Why do some names still say "tesco"?</b></summary>
<br>

The project started as a Tesco-only tracker called Tesco Price Tracker. The product and the repository have a new name, but the images, the database, the sign-in realm, the `/api/tesco` route and the extension's store addresses keep the old one, because running systems and installed extensions depend on them. See [decision 6](docs/adr/0006-store-neutral-naming.md).

</details>

## Authors and licence

Made by [Bogát Bendegúz Gavallér](https://github.com/Bogat25) and Péter Tombor. The code is available under the [BSD 3-Clause licence](LICENSE).

---

<div align="center">
<sub>

[Website](https://price-tracker.gavaller.com) · [Privacy policy](https://price-tracker.gavaller.com/privacy)

Price Tracker is an independent educational project. It is not affiliated with Tesco or Auchan. Product names, pictures and trademarks belong to their owners.

</sub>
</div>
