import { Serie } from './serie.js';
import { series } from './data.js';

const seriesTbody: HTMLElement = document.getElementById('series')!;
const avgSeasonsElem: HTMLElement = document.getElementById('avg-seasons')!;
const detailContainer: HTMLElement = document.getElementById('series-detail')!;

renderSeriesTable(series);
renderAverageSeasons(series);

if (series.length > 0) renderSeriesDetail(series[0]);

function renderSeriesTable(items: Serie[]): void {
  clearTable();
  items.forEach(s => {
    const tr = document.createElement('tr');
    tr.style.cursor = 'pointer';

    const nameLink = `<a href="#" class="series-name-link">${s.name}</a>`;

    tr.innerHTML = `
      <td>${s.id}</td>
      <td>${nameLink}</td>
      <td>${s.channel}</td>
      <td>${s.seasons}</td>
    `;

    tr.addEventListener('click', (e) => {
      e.preventDefault();
      renderSeriesDetail(s);
      highlightRow(tr);
    });

    const a = tr.querySelector('a')!;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      renderSeriesDetail(s);
      highlightRow(tr);
    });

    seriesTbody.appendChild(tr);
  });
}

function renderSeriesDetail(s: Serie): void {
  detailContainer.innerHTML = `
    <div class="card shadow-sm">
      <img class="card-img-top" src="${s.imageUrl}" alt="${s.name}">
      <div class="card-body">
        <h5 class="card-title mb-2">${s.name}</h5>
        <h6 class="card-subtitle mb-3 text-muted">${s.channel} · ${s.seasons} seasons</h6>
        <p class="card-text" style="white-space: pre-wrap;">${s.description}</p>
        <a href="${s.website}" class="card-link" target="_blank" rel="noopener noreferrer">
          ${s.website}
        </a>
      </div>
    </div>
  `;
}

function renderAverageSeasons(items: Serie[]): void {
  if (items.length === 0) {
    avgSeasonsElem.textContent = 'Seasons average: 0';
    return;
  }
  const total = items.reduce((acc, s) => acc + s.seasons, 0);
  const avg = total / items.length;
  avgSeasonsElem.textContent = `Seasons average: ${avg.toFixed(0)}`;
}

function clearTable(): void {
  while (seriesTbody.firstChild) {
    seriesTbody.removeChild(seriesTbody.firstChild);
  }
}

function highlightRow(activeTr: HTMLTableRowElement): void {
  Array.from(seriesTbody.children).forEach((tr: Element) => {
    (tr as HTMLTableRowElement).classList.remove('table-active');
  });

  activeTr.classList.add('table-active');
}

