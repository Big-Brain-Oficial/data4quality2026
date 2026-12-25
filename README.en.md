<a href="https://big-brain-oficial.github.io/data4quality2026/">
  <img src="docs/readme/banner-en.webp" alt="Data4Quality. You have money. Can you use it? An interactive story about digital payments, real outages and software quality" width="100%">
</a>

<br>
<br>

<p align="center">
  <a href="https://big-brain-oficial.github.io/data4quality2026/"><img src="https://img.shields.io/badge/EXPLORE%20THE%20STORY-9D1756?style=for-the-badge" alt="Explore the story"></a>
  <a href="https://big-brain-oficial.github.io/data4quality2026/presentacion.html"><img src="https://img.shields.io/badge/VIEW%20THE%20PRESENTATION-39172D?style=for-the-badge" alt="View the presentation"></a>
</p>

<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/ESPA%C3%91OL-39172D?style=for-the-badge" alt="Español"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/ENGLISH-9D1756?style=for-the-badge" alt="English"></a>
</p>

<p align="center">
  <a href="#the-story">The story</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#what-99-means">What 99% means</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#data-sources">Data</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#running-locally">Running locally</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#team">Team</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML-39172D?style=flat-square&logo=html5&logoColor=FF9FCB" alt="HTML">
  <img src="https://img.shields.io/badge/CSS-39172D?style=flat-square&logo=css&logoColor=FF9FCB" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-39172D?style=flat-square&logo=javascript&logoColor=FF9FCB" alt="JavaScript">
  <img src="https://img.shields.io/badge/no%20dependencies-39172D?style=flat-square" alt="No dependencies">
</p>

Data4Quality is about what happens when the money is in your account but the system doesn’t respond. It starts with a payment that fails on moving day, continues with data from the United Kingdom, Mercado Pago and other countries, and ends with the software quality concepts that explain the problem.

The site and the presentation are available in Spanish only, so the screenshots below are in Spanish.

<p align="center">
  <img src="docs/readme/recorrido-en.webp" alt="Animation of the simulated payment, from the available balance to the message saying it failed" width="100%">
</p>

<img src="docs/readme/cifras-en.webp" alt="158 incidents at nine banks and lenders, 50 Mercado Pago notices, 54 cases linked to their source and 35 countries" width="100%">

## The story

<table>
  <tr>
    <td width="50%" valign="top">
      <br>
      <img src="docs/readme/pago.webp" alt="Phone showing a failed payment next to the real case of a family in England">
      <h3>A payment that fails</h3>
      A first-person simulation based on a real case from January 2025.
      <br><br>
    </td>
    <td width="50%" valign="top">
      <br>
      <img src="docs/readme/bancos.webp" alt="British banks sorted by number of incidents">
      <h3>It wasn’t just a bad day</h3>
      Two years of outages at nine British banks and lenders, by count or duration.
      <br><br>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <br>
      <img src="docs/readme/avisos.webp" alt="Mercado Pago notices stacked by day in November 2026">
      <h3>What about here?</h3>
      Mercado Pago’s notices from November 2026, day by day, with filters by scope.
      <br><br>
    </td>
    <td width="50%" valign="top">
      <br>
      <img src="docs/readme/escala.webp" alt="Chart of electronic payments and cash withdrawals between 2019 and 2026">
      <h3>Putting it in perspective</h3>
      Electronic payments per adult in Argentina are 5.7 times what they were in 2019.
      <br><br>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <br>
      <img src="docs/readme/disponibilidad.webp" alt="A year drawn as squares, with 3 days, 15 hours and 36 minutes of downtime">
      <h3>99% of the time</h3>
      A year drawn as squares, to show how much downtime a percentage hides.
      <br><br>
    </td>
    <td width="50%" valign="top">
      <br>
      <img src="docs/readme/mundo.webp" alt="Globe with dots on the countries that have documented cases">
      <h3>Cases in other countries</h3>
      A globe you can spin, with filters by country and type of incident.
      <br><br>
    </td>
  </tr>
</table>

### Mobile version

<p align="center">
  <img src="docs/readme/celulares.webp" alt="Three phones showing the start of the story, the Mercado Pago notices and the globe of cases" width="90%">
</p>

The bottom menu mimics a banking app, and a progress trail shows where you are in the story. Animations respect the system’s reduced motion preference.

## What 99% means

An availability percentage can sound great and still hide several days of downtime. It also doesn’t tell you when they will happen.

<img src="docs/readme/nueves-en.webp" alt="Downtime per year. 99.999% means 5 minutes, 99.99% means 53 minutes, 99.9% means 8 hours 46 minutes and 99% means 3 days, 15 hours and 36 minutes" width="100%">

## Having a balance doesn’t mean you can use it

For people to be able to use their money, the system has to meet three conditions.

| Condition           | What it involves                                                |
| ------------------- | --------------------------------------------------------------- |
| **Availability**    | Working when it is needed                                       |
| **Fault tolerance** | Keeping one part’s failure from interrupting the whole service  |
| **Recoverability**  | Restoring the service after a failure                           |

For users, this translates into **quality in use**, which means achieving their goal with confidence and without financial harm. This explanation is a simplification of ISO/IEC 25010:2023 and ISO/IEC 25019:2023.

## Data sources

| Information                | Source |
| -------------------------- | ------ |
| Moving day case            | [Property Industry Eye](https://propertyindustryeye.com/barclays-it-chaos-and-service-outage-left-a-family-homeless/) and [The BCI](https://www.thebci.org/news/lessons-from-barclays-it-incident.html) |
| British bank outages       | UK Parliament’s Treasury Committee, through press coverage and the banks’ letters |
| Mercado Pago notices       | [Public status history](https://status.mercadopago.com/history) |
| Electronic and QR payments | Central Bank of Argentina (BCRA), reports on [financial inclusion](https://www.bcra.gob.ar/publicaciones/informe-de-inclusion-financiera-primer-semestre-2026/) and [retail payments](https://www.bcra.gob.ar/publicaciones/informe-de-pagos-minoristas-septiembre-de-2026/) |
| Cases in other countries   | News stories and reports, linked in each case |
| Globe cartography          | [Natural Earth](https://www.naturalearthdata.com) |

The data and method can be downloaded as JSON from **Datos, método y descarga**, at the end of the story.

### Data limitations

- The simulation simplifies the real case and uses fictional amounts.
- Each British bank defines “incident” in its own way, so the ranking is not a like-for-like comparison.
- Only three of the nine British institutions have outage hours in the sources consulted.
- The Mercado Pago notices are a sample from November 4 to 24, 2026. They show the intervals published by the company, not the actual downtime or the number of people affected.
- The cases from other countries are a selection and can’t be used to compare countries.
- The data is embedded in the site and is not updated automatically.

## Presentation

[`presentacion.html`](https://big-brain-oficial.github.io/data4quality2026/presentacion.html) is a version for projecting, with fixed screens and larger text.

| Key                                           | Action  |
| --------------------------------------------- | ------- |
| <kbd>Enter</kbd> <kbd>→</kbd> <kbd>↓</kbd>    | Forward |
| <kbd>←</kbd> <kbd>↑</kbd>                     | Back    |

## Running locally

There is nothing to install or build. Just clone the repository and open `index.html` in your browser.

```bash
git clone https://github.com/Big-Brain-Oficial/data4quality2026.git
```

<details>
<summary><b>Code structure</b></summary>
<br>

```
index.html            interactive story, data and globe
presentacion.html     version for the oral presentation
brand.css             colors, typography and spacing
checkout.css / .js    simulated payment and real case
story.css / .js       story foundations and data download
evidencia.js          British bank outages
avisos.js             Mercado Pago notices
disponibilidad.*      how much time each percentage represents
viaje.css / .js       progress trail
casos.css             view of cases in other countries
world-tour.js         automatic globe tour
celular.css           adjustments for phones
assets/               Inter typeface and licenses
docs/readme/          images for the READMEs
```

The data lives inside `index.html` and `presentacion.html`, in `application/json` blocks. Any change has to be made in both files.

</details>

## Team

| Member          | GitHub                                               | LinkedIn                                                            |
| --------------- | ---------------------------------------------------- | ------------------------------------------------------------------- |
| Tomás Duarte    | [@TomiDuarte](https://github.com/TomiDuarte)         | [Profile](https://www.linkedin.com/in/tomas-duarte-27a133237/)       |
| Paula Kozak     | [@Paukozak](https://github.com/Paukozak)             | [Profile](https://www.linkedin.com/in/paula-kozak/)                  |
| Gonzalo Orban   | [@gonzaorban](https://github.com/gonzaorban)         | [Profile](https://www.linkedin.com/in/gonzaorban/)                   |
| Agustin Orquera | [@AgusOrq](https://github.com/AgusOrq)               | [Profile](https://www.linkedin.com/in/agustinorquera/)               |
| Carla Urturi    | [@CarlaU13](https://github.com/CarlaU13)             | [Profile](https://www.linkedin.com/in/carla-urturi-160b87432/)       |
| Jeronimo Zapata | [@JeronimoZapata](https://github.com/JeronimoZapata) | [Profile](https://www.linkedin.com/in/jeronimo-zapata/)              |

---

<p align="center">
  <sub><a href="assets/Inter-OFL.txt">Inter</a> typeface and <a href="assets/Lucide-LICENSE.txt">Lucide</a> icons, with their licenses included in the repository.</sub>
</p>
