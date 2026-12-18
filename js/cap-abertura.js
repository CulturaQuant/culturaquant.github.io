// Opening figure. Left, an outline of Brazil with one gold dot for each of the 700 Brazilian cultural items (105 in
// the North, 166 in the Northeast, 113 in the Centro-Oeste, 179 in the Southeast, 137 in the South, the paper's
// counts). Right, 700 indigo dots, the rarity-matched control facts from Italy, Spain, Germany, the United Kingdom and
// Argentina. 1. Threads pair gold dots with indigo ones. 2. The model is quantized to 8-bit and a spirit level reads
// the differential erosion (cultural drop minus control drop): the bubble settles at +0.2 pp inside the band of
// gaps the design can rule out (1.8 pp). 3. At 4-bit the pooled bubble moves to +0.7 pp, still inside, while the
// three Qwen2.5 models sit outside it at 3.1 to 3.5 pp. Numbers are the paper's (abstract, Section 5, Table 4).
// Schematic: where a dot sits inside its region or its cloud, the threads and the bit cells are drawings.
import { ligar, semente, esc, contar, sg, intervalo } from './cap-base.js';

const DIC = {
  en: {
    passos: ['Pair each fact', 'Quantize to 8-bit', 'Then to 4-bit'],
    regioes: { N: 'North', NE: 'Northeast', CO: 'Centro-Oeste', SE: 'Southeast', S: 'South' },
    tituloMapa: 'Brazilian cultural facts', tituloCtl: 'Controls from elsewhere',
    paises: ['Italy', 'Spain', 'Germany', 'United Kingdom', 'Argentina'],
    pares: 'pairs', paresSub: 'one to one, matched on rarity',
    bits: ['FP16', '8-bit', '4-bit'],
    nivelEsq: 'Brazilian erode slower', nivelMeio: 'same rate', nivelDir: 'Brazilian erode faster',
    faixa: 'gaps beyond about 1.8 pp excluded',
    fam: 'Qwen2.5',
    n1: 'pooled differential at 8-bit across the 6 measurable models. Every per-model interval crosses zero.',
    n2: 'is about the size beyond which the design excludes a pooled gap at 8-bit, in either direction.',
    n3: 'the cultural penalty at 4-bit, found only in the three Qwen2.5 models.',
    ate: 'to',
    esquema: 'Schematic',
    legenda: 'One dot is one item, 700 Brazilian and 700 controls, and every Brazilian item has its own control. Where a dot sits inside a region, the threads and the bit cells are drawn. The level shows the paper\u2019s pooled differentials with their 95% intervals, and the Qwen2.5 models at 4-bit.',
    replay: 'Play again',
    dicaBR: (r, n) => `<b>Brazilian cultural fact.</b> <i>${r}, one of ${n} items.</i>`,
    dicaCtl: '<b>Control fact.</b> <i>The same shape from Italy, Spain, Germany, the United Kingdom or Argentina, matched on rarity.</i>',
    dicaNivel8: (v, c) => `<b>8-bit, pooled.</b> <i>${v} pp ${c}. Inside the band the design can rule out.</i>`,
    dicaNivel4: (v, c) => `<b>4-bit, pooled.</b> <i>${v} pp ${c}. Still crosses zero.</i>`,
    dicaQ: (n, v) => `<b>${n}, 4-bit.</b> <i>${v} pp. The interval excludes zero.</i>`,
    alt: 'An outline of Brazil with 700 gold dots, one for each Brazilian cultural item, and 700 indigo dots, the matched controls from Italy, Spain, Germany, the United Kingdom and Argentina. Threads pair each Brazilian item one to one with a control matched on rarity. Quantizing the models to 8-bit, a spirit level reading the differential erosion settles at +0.2 percentage points, inside the band of 1.8 points that the design can rule out. At 4-bit the pooled reading is +0.7, still inside, while the three Qwen2.5 models read 3.1 to 3.5 points, outside it.',
  },
  pt: {
    passos: ['Parear cada fato', 'Quantizar para 8 bits', 'Depois para 4 bits'],
    regioes: { N: 'Norte', NE: 'Nordeste', CO: 'Centro-Oeste', SE: 'Sudeste', S: 'Sul' },
    tituloMapa: 'Fatos culturais brasileiros', tituloCtl: 'Controles de outros países',
    paises: ['Itália', 'Espanha', 'Alemanha', 'Reino Unido', 'Argentina'],
    pares: 'pares', paresSub: 'um a um, pareados por raridade',
    bits: ['FP16', '8 bits', '4 bits'],
    nivelEsq: 'brasileiros se perdem menos', nivelMeio: 'mesmo ritmo', nivelDir: 'brasileiros se perdem mais',
    faixa: 'diferenças acima de cerca de 1,8 p.p. excluídas',
    fam: 'Qwen2.5',
    n1: 'de diferencial agrupado com 8 bits nos 6 modelos mensuráveis. Todo intervalo por modelo cruza o zero.',
    n2: 'é cerca do tamanho acima do qual o desenho exclui uma diferença agrupada com 8 bits, nos dois sentidos.',
    n3: 'de penalidade cultural com 4 bits, encontrada só nos três modelos Qwen2.5.',
    ate: 'a',
    esquema: 'Esquema',
    legenda: 'Cada ponto é um item, 700 brasileiros e 700 controles, e cada item brasileiro tem o seu controle. O lugar de cada ponto dentro da região, os fios e as células de bits são desenhados. O nível mostra os diferenciais agrupados do artigo com os intervalos de 95%, e os modelos Qwen2.5 com 4 bits.',
    replay: 'Ver de novo',
    dicaBR: (r, n) => `<b>Fato cultural brasileiro.</b> <i>${r}, um dos ${n} itens.</i>`,
    dicaCtl: '<b>Fato de controle.</b> <i>A mesma forma, da Itália, Espanha, Alemanha, Reino Unido ou Argentina, pareado por raridade.</i>',
    dicaNivel8: (v, c) => `<b>8 bits, agrupado.</b> <i>${v} p.p. ${c}. Dentro da faixa que o desenho consegue excluir.</i>`,
    dicaNivel4: (v, c) => `<b>4 bits, agrupado.</b> <i>${v} p.p. ${c}. Ainda cruza o zero.</i>`,
    dicaQ: (n, v) => `<b>${n}, 4 bits.</b> <i>${v} p.p. O intervalo exclui o zero.</i>`,
    alt: 'O contorno do Brasil com 700 pontos dourados, um para cada item cultural brasileiro, e 700 pontos azul-anil, os controles pareados da Itália, Espanha, Alemanha, Reino Unido e Argentina. Fios ligam cada item brasileiro, um a um, a um controle pareado por raridade. Com os modelos quantizados para 8 bits, um nível de bolha que lê a erosão diferencial se acomoda em +0,2 ponto percentual, dentro da faixa de 1,8 ponto que o desenho consegue excluir. Com 4 bits a leitura agrupada é +0,7, ainda dentro, enquanto os três modelos Qwen2.5 leem 3,1 a 3,5 pontos, fora dela.',
  },
  es: {
    passos: ['Emparejar cada hecho', 'Cuantizar a 8 bits', 'Luego a 4 bits'],
    regioes: { N: 'Norte', NE: 'Nordeste', CO: 'Centro-Oeste', SE: 'Sudeste', S: 'Sur' },
    tituloMapa: 'Hechos culturales brasileños', tituloCtl: 'Controles de otros países',
    paises: ['Italia', 'España', 'Alemania', 'Reino Unido', 'Argentina'],
    pares: 'pares', paresSub: 'uno a uno, emparejados por rareza',
    bits: ['FP16', '8 bits', '4 bits'],
    nivelEsq: 'los brasileños se pierden menos', nivelMeio: 'mismo ritmo', nivelDir: 'los brasileños se pierden más',
    faixa: 'diferencias superiores a cerca de 1,8 pp excluidas',
    fam: 'Qwen2.5',
    n1: 'de diferencial agrupado con 8 bits en los 6 modelos medibles. Todo intervalo por modelo cruza el cero.',
    n2: 'es cerca del tamaño por encima del cual el diseño excluye una diferencia agrupada con 8 bits, en ambos sentidos.',
    n3: 'de penalización cultural con 4 bits, hallada solo en los tres modelos Qwen2.5.',
    ate: 'a',
    esquema: 'Esquema',
    legenda: 'Cada punto es un ítem, 700 brasileños y 700 controles, y cada ítem brasileño tiene su propio control. El lugar de cada punto dentro de la región, los hilos y las celdas de bits están dibujados. El nivel muestra los diferenciales agrupados del artículo con sus intervalos de 95%, y los modelos Qwen2.5 con 4 bits.',
    replay: 'Ver otra vez',
    dicaBR: (r, n) => `<b>Hecho cultural brasileño.</b> <i>${r}, uno de los ${n} ítems.</i>`,
    dicaCtl: '<b>Hecho de control.</b> <i>La misma forma, de Italia, España, Alemania, Reino Unido o Argentina, emparejado por rareza.</i>',
    dicaNivel8: (v, c) => `<b>8 bits, agrupado.</b> <i>${v} pp ${c}. Dentro de la banda que el diseño puede excluir.</i>`,
    dicaNivel4: (v, c) => `<b>4 bits, agrupado.</b> <i>${v} pp ${c}. Aún cruza el cero.</i>`,
    dicaQ: (n, v) => `<b>${n}, 4 bits.</b> <i>${v} pp. El intervalo excluye el cero.</i>`,
    alt: 'El contorno de Brasil con 700 puntos dorados, uno por cada ítem cultural brasileño, y 700 puntos azul añil, los controles emparejados de Italia, España, Alemania, Reino Unido y Argentina. Hilos unen cada ítem brasileño, uno a uno, con un control emparejado por rareza. Con los modelos cuantizados a 8 bits, un nivel de burbuja que lee la erosión diferencial se acomoda en +0,2 puntos porcentuales, dentro de la banda de 1,8 puntos que el diseño puede excluir. Con 4 bits la lectura agrupada es +0,7, aún dentro, mientras que los tres modelos Qwen2.5 leen 3,1 a 3,5 puntos, fuera de ella.',
  },
};

const NS = 'http://www.w3.org/2000/svg';
const ORDEM = ['N', 'NE', 'CO', 'SE', 'S'];
const TOM = { N: 0.07, NE: 0.15, CO: 0.1, SE: 0.2, S: 0.07 };
// where each region label sits, in the 1000 x 1026 box of the map, and the point its leader touches
const ROTULOS = { N: { t: [60, 60], a: [300, 200] }, NE: { t: [840, 60], a: [840, 300] }, CO: { t: [40, 640], a: [400, 580] }, SE: { t: [900, 760], a: [800, 700] }, S: { t: [840, 960], a: [590, 900] } };

function el(tag, attrs, pai) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (pai) pai.appendChild(e);
  return e;
}

function geometria(bucket) {
  if (bucket === 'largo') {
    return {
      W: 1000, H: 560, bucket,
      mapa: { x: 30, y: 8, s: 0.38 },
      ctl: { x: 600, y: 8, w: 370, h: 392 },
      cxC: 500, cyC: 92, cxM: 500, cyM: 226,
      nivel: { x: 250, w: 520, y: 432, h: 26, gap: 18 },
      raio: 1.75, fonte: 14,
    };
  }
  return {
    W: 440, H: 1004, bucket,
    mapa: { x: 20, y: 8, s: 0.4 },
    ctl: { x: 20, y: 594, w: 400, h: 236 },
    cxC: 112, cyC: 486, cxM: 334, cyM: 454,
    nivel: { x: 78, w: 330, y: 872, h: 24, gap: 16 },
    raio: 1.6, fonte: 12,
  };
}

export function iniciar(figura, site) {
  const F = site.fatos;
  const M = window.MAPA_BR;
  const cfg = {
    nome: 'abertura', css: ['cap-abertura'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 760 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t, bucket }) {
      const G = geometria(bucket);
      const largo = bucket === 'largo';
      vista.innerHTML = `
        <ol class="ab-passos" aria-hidden="true">
          ${t.passos.map((p, i) => `<li data-p="${i}"><span class="ab-passo-ic">${site.icone(['link', 'cpu', 'ruler'][i], 17)}</span><span>${esc(p)}</span></li>`).join('')}
        </ol>
        <div class="ab-quadro">
          <svg class="ab-svg" viewBox="0 0 ${G.W} ${G.H}" role="presentation" focusable="false"></svg>
          <span class="cc-esquema ab-esquema">${esc(t.esquema)}</span>
          <div class="cc-dica" role="tooltip" hidden></div>
        </div>
        <ul class="ab-numeros">
          <li><button type="button" class="ab-n-linha ab-n-a" data-g="a"><span class="ab-n-num"><b class="ab-n cc-num"></b><span class="ab-u">pp</span></span><span class="ab-n-txt">${esc(t.n1)}</span></button></li>
          <li><button type="button" class="ab-n-linha ab-n-b" data-g="b"><span class="ab-n-num"><b class="ab-n cc-num"></b><span class="ab-u">pp</span></span><span class="ab-n-txt">${esc(t.n2)}</span></button></li>
          <li><button type="button" class="ab-n-linha ab-n-c" data-g="c"><span class="ab-n-num"><b class="ab-n cc-num"></b><span class="ab-a">${esc(t.ate)}</span><b class="ab-n cc-num"></b><span class="ab-u">pp</span></span><span class="ab-n-txt">${esc(t.n3)}</span></button></li>
        </ul>`;
      const pp = site.lingua === 'en' ? 'pp' : (site.lingua === 'pt' ? 'p.p.' : 'pp');
      vista.querySelectorAll('.ab-u').forEach((u) => { u.textContent = pp; });
      const svg = vista.querySelector('.ab-svg');
      const defs = el('defs', {}, svg);
      const gv = el('linearGradient', { id: 'ab-vidro', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
      el('stop', { offset: '0', 'stop-color': '#fbfdf6' }, gv);
      el('stop', { offset: '0.55', 'stop-color': '#e6efde' }, gv);
      el('stop', { offset: '1', 'stop-color': '#cfdcc7' }, gv);
      const gb = el('radialGradient', { id: 'ab-bolha', cx: 0.38, cy: 0.3, r: 0.8 }, defs);
      el('stop', { offset: '0', 'stop-color': '#ffffff' }, gb);
      el('stop', { offset: '0.45', 'stop-color': '#bfe0cf' }, gb);
      el('stop', { offset: '1', 'stop-color': '#5aa683' }, gb);

      // ---- the map
      const mp = G.mapa;
      const px = (x, y) => [mp.x + x * mp.s, mp.y + y * mp.s];
      const gMapa = el('g', { class: 'ab-mapa' }, svg);
      const gTit = el('g', { class: 'ab-titulos' }, svg);
      const gReg = el('g', { transform: `translate(${mp.x} ${mp.y}) scale(${mp.s})`, class: 'ab-regioes' }, gMapa);
      const regioes = {};
      for (const k of ORDEM) {
        regioes[k] = el('path', { d: M.regioes[k].d, fill: `rgba(var(--ouro-rgb), ${TOM[k]})`, stroke: 'rgba(var(--tinta-rgb), 0.62)', 'stroke-width': 1.3, 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke', class: 'ab-reg' }, gReg);
      }
      const gUf = el('g', { fill: 'none', stroke: 'rgba(var(--tinta-rgb), 0.16)', 'stroke-width': 0.7 }, gReg);
      for (const c in M.ufs) el('path', { d: M.ufs[c].d, 'vector-effect': 'non-scaling-stroke' }, gUf);

      // gold dots, one per Brazilian item
      const gOuro = el('g', { class: 'ab-ouro' }, svg);
      const ouros = [];
      for (const k of ORDEM) {
        for (const [x, y] of M.pontos[k]) {
          const [X, Y] = px(x, y);
          const c = el('circle', { cx: X.toFixed(1), cy: Y.toFixed(1), r: G.raio, fill: 'var(--ouro)', class: 'ab-d ab-d-ouro', 'data-tip': 'br', 'data-r': k }, gOuro);
          ouros.push({ c, x: X, y: Y, k });
        }
      }
      // region labels with the counts of the paper
      const gRot = el('g', { class: 'ab-rotulos' }, svg);
      const rotulos = [];
      for (const k of ORDEM) {
        const [tx, ty] = px(ROTULOS[k].t[0], ROTULOS[k].t[1]);
        const [ax, ay] = px(ROTULOS[k].a[0], ROTULOS[k].a[1]);
        const g = el('g', { class: 'ab-rot' }, gRot);
        el('line', { x1: tx, y1: ty, x2: ax, y2: ay, stroke: 'rgba(var(--tinta-rgb), 0.45)', 'stroke-width': 0.9 }, g);
        el('circle', { cx: ax, cy: ay, r: 2.6, fill: 'var(--nanquim)' }, g);
        const w = largo ? 64 : 58, h = largo ? 22 : 20;
        el('rect', { x: tx - w / 2, y: ty - h / 2, width: w, height: h, rx: 4, fill: 'var(--papel)', stroke: 'rgba(var(--tinta-rgb), 0.55)', 'stroke-width': 1 }, g);
        const tx2 = el('text', { x: tx, y: ty + G.fonte * 0.34, 'text-anchor': 'middle', 'font-size': G.fonte, fill: 'var(--nanquim)' }, g);
        tx2.innerHTML = `<tspan font-weight="700">${k}</tspan> <tspan class="cc-num">${site.fmt(F.probe.regions[k])}</tspan>`;
        rotulos.push(g);
      }

      // ---- the control cloud
      const C = G.ctl;
      const gCtl = el('g', { class: 'ab-ctl' }, svg);
      const caixa = el('rect', { x: C.x, y: C.y, width: C.w, height: C.h, rx: 16, fill: 'rgba(var(--anil-rgb), 0.06)', stroke: 'rgba(var(--anil-rgb), 0.55)', 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }, gCtl);
      // country chips, wrapped in rows
      const gChips = el('g', { class: 'ab-chips' }, gCtl);
      let cxp = C.x + 14, cyp = C.y + 14;
      const chipH = largo ? 22 : 20, fs = largo ? 12.5 : 11.5;
      for (const nome of t.paises) {
        const w = nome.length * fs * 0.52 + 18;
        if (cxp + w > C.x + C.w - 10) { cxp = C.x + 14; cyp += chipH + 6; }
        const g = el('g', { class: 'ab-chip' }, gChips);
        el('rect', { x: cxp, y: cyp, width: w, height: chipH, rx: chipH / 2, fill: 'var(--carta)', stroke: 'rgba(var(--anil-rgb), 0.6)', 'stroke-width': 1 }, g);
        const tt = el('text', { x: cxp + w / 2, y: cyp + chipH / 2 + fs * 0.34, 'text-anchor': 'middle', 'font-size': fs, fill: 'var(--anil-escuro)' }, g);
        tt.textContent = nome;
        cxp += w + 6;
      }
      const topoDots = cyp + chipH + 16;
      // indigo dots: dart throwing inside the box, below the chips
      const rnd = semente(2026);
      const area = { x0: C.x + 14, x1: C.x + C.w - 14, y0: topoDots, y1: C.y + C.h - 14 };
      let d = Math.sqrt(((area.x1 - area.x0) * (area.y1 - area.y0)) / 700) * 1.02;
      let azuis = [];
      for (let volta = 0; volta < 40; volta++) {
        azuis = [];
        let tent = 0;
        while (azuis.length < 700 && tent < 90000) {
          tent++;
          const x = area.x0 + rnd() * (area.x1 - area.x0), y = area.y0 + rnd() * (area.y1 - area.y0);
          let ok = true;
          for (let i = 0; i < azuis.length; i++) { const a = azuis[i]; if ((a[0] - x) * (a[0] - x) + (a[1] - y) * (a[1] - y) < d * d) { ok = false; break; } }
          if (ok) azuis.push([x, y]);
        }
        if (azuis.length >= 700) break;
        d *= 0.97;
      }
      const gAzul = el('g', { class: 'ab-azul' }, svg);
      const azulC = azuis.map(([x, y]) => ({ c: el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: G.raio, fill: 'var(--anil)', class: 'ab-d ab-d-azul', 'data-tip': 'ctl' }, gAzul), x, y }));

      // titles above the two clouds
      const titulo = (txt, x, y, anc, cls) => { const e = el('text', { x, y, 'text-anchor': anc, 'font-size': G.fonte, class: 'ab-tit ' + cls }, gTit); e.textContent = txt; return e; };
      const tMapa = titulo(t.tituloMapa, mp.x, mp.y + mp.s * 1026 + 18, 'start', 'ab-tit-br');
      const tCtl = largo ? titulo(t.tituloCtl, C.x + C.w, C.y + C.h + 18, 'end', 'ab-tit-ctl') : titulo(t.tituloCtl, C.x, C.y - 10, 'start', 'ab-tit-ctl');

      // ---- pairing threads (26 pairs)
      const gArcos = el('g', { class: 'ab-arcos' }, svg);
      const arcos = [];
      const r2 = semente(404);
      const porRegiao = { N: 4, NE: 7, CO: 5, SE: 7, S: 3 };
      const usadosAz = new Set();
      for (const k of ORDEM) {
        const daRegiao = ouros.filter((o) => o.k === k);
        for (let i = 0; i < porRegiao[k]; i++) {
          const o = daRegiao[Math.floor(r2() * daRegiao.length)];
          let j; do { j = Math.floor(r2() * azulC.length); } while (usadosAz.has(j));
          usadosAz.add(j);
          const a = azulC[j];
          const dx = a.x - o.x;
          const p = el('path', {
            d: largo ? `M${o.x.toFixed(1)} ${o.y.toFixed(1)} C${(o.x + dx * 0.45).toFixed(1)} ${o.y.toFixed(1)} ${(a.x - dx * 0.45).toFixed(1)} ${a.y.toFixed(1)} ${a.x.toFixed(1)} ${a.y.toFixed(1)}`
              : `M${o.x.toFixed(1)} ${o.y.toFixed(1)} C${(o.x + 60).toFixed(1)} ${((o.y + a.y) / 2).toFixed(1)} ${(a.x - 60).toFixed(1)} ${((o.y + a.y) / 2).toFixed(1)} ${a.x.toFixed(1)} ${a.y.toFixed(1)}`,
            fill: 'none', stroke: 'rgba(var(--tinta-rgb), 0.55)', 'stroke-width': 1.1, 'stroke-linecap': 'round', class: 'ab-arco', opacity: 0,
          }, gArcos);
          arcos.push({ p, o, a });
        }
      }

      // ---- centre: counter, the model with its bit cells, the precision chips
      const gCentro = el('g', { class: 'ab-centro' }, svg);
      const cont = el('g', { class: 'ab-contador' }, gCentro);
      const nPares = el('text', { x: G.cxC, y: G.cyC, 'text-anchor': 'middle', 'font-size': largo ? 46 : 40, 'font-weight': 600, fill: 'var(--nanquim)', class: 'cc-num' }, cont);
      const nParesRot = el('text', { x: G.cxC, y: G.cyC + (largo ? 20 : 17), 'text-anchor': 'middle', 'font-size': G.fonte + 1, 'font-weight': 700, fill: 'var(--nanquim)' }, cont);
      nParesRot.textContent = t.pares;
      const nParesSub = el('text', { x: G.cxC, y: G.cyC + (largo ? 38 : 33), 'text-anchor': 'middle', 'font-size': G.fonte - 1.5, fill: 'var(--sepia)', 'font-style': 'italic' }, cont);
      nParesSub.textContent = t.paresSub;
      // the model: cpu glyph and 16 bit cells
      const modelo = el('g', { class: 'ab-modelo', transform: `translate(${G.cxM - 76} ${G.cyM})` }, gCentro);
      const cpu = el('svg', { x: 62, y: 0, width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: 'var(--nanquim)', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, modelo);
      cpu.innerHTML = window.ICONES_TRACO.cpu;
      const celulas = [];
      for (let i = 0; i < 16; i++) celulas.push(el('rect', { x: i * 9.5, y: 40, width: 8, height: 14, rx: 1.5, fill: 'var(--nanquim)', class: 'ab-cel' }, modelo));
      const posCel = [
        celulas.map((_, i) => ({ x: i * 9.5, w: 8 })),
        celulas.map((_, i) => ({ x: Math.floor(i / 2) * 19, w: 17.5 })),
        celulas.map((_, i) => ({ x: Math.floor(i / 4) * 38, w: 36 })),
      ];
      const chipsBits = [];
      const gBits = el('g', { class: 'ab-bits' }, modelo);
      const larguraChip = 48;
      t.bits.forEach((b, i) => {
        const x = i * (larguraChip + 4) + 2;
        const g = el('g', { class: 'ab-bit' }, gBits);
        const r = el('rect', { x, y: 64, width: larguraChip, height: 20, rx: 10, fill: 'transparent', stroke: 'rgba(var(--tinta-rgb), 0.45)', 'stroke-width': 1 }, g);
        const tx = el('text', { x: x + larguraChip / 2, y: 64 + 14, 'text-anchor': 'middle', 'font-size': G.fonte - 2, fill: 'var(--sepia)' }, g);
        tx.textContent = b;
        chipsBits.push({ g, r, tx });
      });

      // ---- the level (two vials, 8-bit and 4-bit, one scale)
      const N = G.nivel;
      const escala = N.w / 10; // px per pp, scale from -5 to +5
      const X = (v) => N.x + N.w / 2 + v * escala;
      const gN = el('g', { class: 'ab-nivel' }, svg);
      const linhas = [N.y, N.y + N.h + N.gap];
      const faixa = el('rect', { x: X(-F.gap), y: N.y - 8, width: 2 * F.gap * escala, height: 2 * N.h + N.gap + 16, rx: 4, fill: 'rgba(var(--mata-rgb), 0.17)', stroke: 'var(--mata)', 'stroke-width': 1.4, 'stroke-dasharray': '4 3', class: 'ab-faixa' }, gN);
      const faixaRot = el('text', { x: X(0), y: N.y - 14, 'text-anchor': 'middle', 'font-size': G.fonte - 1.5, fill: 'var(--mata-escuro)', class: 'ab-faixa-rot' }, gN);
      faixaRot.textContent = t.faixa;
      const vidros = linhas.map((yy, i) => {
        const g = el('g', { class: 'ab-vidro ab-vidro-' + i }, gN);
        el('rect', { x: N.x, y: yy, width: N.w, height: N.h, rx: N.h / 2, fill: 'url(#ab-vidro)', stroke: 'rgba(var(--tinta-rgb), 0.6)', 'stroke-width': 1.2 }, g);
        const lab = el('text', { x: N.x - 10, y: yy + N.h / 2 + G.fonte * 0.34, 'text-anchor': 'end', 'font-size': G.fonte, fill: 'var(--nanquim)', 'font-weight': 700 }, g);
        lab.textContent = t.bits[i + 1];
        return g;
      });
      // centre mark and scale ticks
      const gEsc = el('g', { class: 'ab-escala' }, gN);
      for (let v = -4; v <= 4; v += 2) {
        el('line', { x1: X(v), y1: N.y + 2 * N.h + N.gap + 8, x2: X(v), y2: N.y + 2 * N.h + N.gap + 13, stroke: 'rgba(var(--tinta-rgb), 0.6)', 'stroke-width': 1 }, gEsc);
        const tk = el('text', { x: X(v), y: N.y + 2 * N.h + N.gap + 13 + G.fonte, 'text-anchor': 'middle', 'font-size': G.fonte - 2, fill: 'var(--sepia)', class: 'cc-num' }, gEsc);
        tk.textContent = (v < 0 ? '\u2212' : v > 0 ? '+' : '') + site.fmt(Math.abs(v), 0);
      }
      const unTxt = el('text', { x: X(5), y: N.y + 2 * N.h + N.gap + 13 + G.fonte, 'text-anchor': 'end', 'font-size': G.fonte - 2, fill: 'var(--sepia)', 'font-style': 'italic' }, gEsc);
      unTxt.textContent = pp;
      el('line', { x1: X(0), y1: N.y + 3, x2: X(0), y2: N.y + 2 * N.h + N.gap - 3, stroke: 'rgba(var(--tinta-rgb), 0.55)', 'stroke-width': 1.2, 'stroke-dasharray': '2 3' }, gEsc);
      const dirY = N.y + 2 * N.h + N.gap + 13 + G.fonte + 14;
      const dEsq = el('text', { x: N.x, y: dirY, 'text-anchor': 'start', 'font-size': G.fonte - 2, fill: 'var(--sepia)', 'font-style': 'italic' }, gN);
      dEsq.textContent = '\u2190 ' + t.nivelEsq;
      const dDir = el('text', { x: N.x + N.w, y: dirY, 'text-anchor': 'end', 'font-size': G.fonte - 2, fill: 'var(--sepia)', 'font-style': 'italic' }, gN);
      dDir.textContent = t.nivelDir + ' \u2192';

      // whiskers, bubbles, Qwen2.5 markers
      const leitura = (i, cls) => {
        const yc = linhas[i] + N.h / 2;
        const g = el('g', { class: 'ab-leitura ' + cls }, gN);
        const bigode = el('g', { class: 'ab-bigode' }, g);
        const lin = el('line', { x1: 0, y1: yc, x2: 0, y2: yc, stroke: 'var(--nanquim)', 'stroke-width': 1.8 }, bigode);
        const ca = el('line', { x1: 0, y1: yc - 6, x2: 0, y2: yc + 6, stroke: 'var(--nanquim)', 'stroke-width': 1.8 }, bigode);
        const cb = el('line', { x1: 0, y1: yc - 6, x2: 0, y2: yc + 6, stroke: 'var(--nanquim)', 'stroke-width': 1.8 }, bigode);
        const bolha = el('ellipse', { cx: 0, cy: yc, rx: N.h * 0.78, ry: N.h * 0.36, fill: 'url(#ab-bolha)', stroke: 'var(--nanquim)', 'stroke-width': 1.3, class: 'ab-bolha' }, g);
        const alvo = el('rect', { x: 0, y: linhas[i], width: 0, height: N.h, fill: 'transparent', 'data-tip': i === 0 ? 'n8' : 'n4' }, g);
        return { g, bigode, lin, ca, cb, bolha, yc, alvo, v: 0, lo: 0, hi: 0, sb: 0 };
      };
      const L8 = leitura(0, 'ab-l8'), L4 = leitura(1, 'ab-l4');
      const pinta = (L) => {
        L.bolha.setAttribute('cx', X(L.v).toFixed(2));
        const a = X(L.lo), b = X(L.hi);
        L.lin.setAttribute('x1', a.toFixed(2)); L.lin.setAttribute('x2', b.toFixed(2));
        L.ca.setAttribute('x1', a.toFixed(2)); L.ca.setAttribute('x2', a.toFixed(2));
        L.cb.setAttribute('x1', b.toFixed(2)); L.cb.setAttribute('x2', b.toFixed(2));
        L.alvo.setAttribute('x', (X(L.v) - N.h).toFixed(2)); L.alvo.setAttribute('width', (2 * N.h).toFixed(2));
      };
      const qw = F.models6.filter((m) => m.fam === 'Qwen2.5');
      const marcadores = qw.map((m, i) => {
        const yc = linhas[1] + N.h / 2 + (i - 1) * 7;
        const g = el('g', { class: 'ab-q', 'data-tip': 'q', 'data-q': i }, gN);
        const c = el('circle', { cx: X(m.e4).toFixed(2), cy: yc, r: 5.2, fill: 'var(--vermelho)', stroke: 'var(--carta)', 'stroke-width': 1.2 }, g);
        return { g, c, m };
      });
      const qRot = el('text', { x: X(3.3), y: linhas[1] - 4, 'text-anchor': 'middle', 'font-size': G.fonte - 1, fill: 'var(--vermelho)', 'font-weight': 700, class: 'ab-q-rot' }, gN);
      qRot.textContent = t.fam;

      const refs = {
        G, svg, ouros, azulC, arcos, regioes, rotulos, caixa, gChips, tMapa, tCtl, nPares, cont, modelo, celulas, posCel, chipsBits,
        faixa, faixaRot, L8, L4, pinta, marcadores, qRot, vidros, X, dirs: [dEsq, dDir], gEsc,
        nums: [...vista.querySelectorAll('.ab-n')],
        passos: [...vista.querySelectorAll('.ab-passos li')],
        linhas: [...vista.querySelectorAll('.ab-n-linha')],
        esquema: vista.querySelector('.ab-esquema'),
        gMapa, gOuro, gAzul, gCtl, gTit, gRot,
      };

      // stat rows light parts of the figure
      for (const b of refs.linhas) {
        const aceso = () => { vista.classList.add('ab-foco-' + b.dataset.g); };
        const apagado = () => { vista.classList.remove('ab-foco-' + b.dataset.g); };
        b.addEventListener('mouseenter', aceso); b.addEventListener('focus', aceso);
        b.addEventListener('mouseleave', apagado); b.addEventListener('blur', apagado);
        b.addEventListener('click', () => vista.classList.toggle('ab-foco-' + b.dataset.g));
      }
      // tips
      const quadro = vista.querySelector('.ab-quadro'), dica = vista.querySelector('.cc-dica');
      const mostrar = (ev) => {
        const alvo = ev.target.closest && ev.target.closest('[data-tip]');
        if (!alvo || !alvo.getBoundingClientRect) { dica.hidden = true; return; }
        const k = alvo.dataset.tip;
        if (k === 'br') dica.innerHTML = t.dicaBR(t.regioes[alvo.dataset.r], site.fmt(F.probe.regions[alvo.dataset.r]));
        else if (k === 'ctl') dica.innerHTML = t.dicaCtl;
        else if (k === 'n8') dica.innerHTML = t.dicaNivel8(sg(site, F.pooled.e8), intervalo(site, F.pooled.c8[0], F.pooled.c8[1]));
        else if (k === 'n4') dica.innerHTML = t.dicaNivel4(sg(site, F.pooled.e4), intervalo(site, F.pooled.c4[0], F.pooled.c4[1]));
        else if (k === 'q') { const m = qw[Number(alvo.dataset.q)]; dica.innerHTML = t.dicaQ(m.name, sg(site, m.e4)); }
        dica.hidden = false;
        const q = quadro.getBoundingClientRect(), a = alvo.getBoundingClientRect();
        const x = (a.left + a.width / 2 - q.left) / q.width, y = (a.top - q.top) / q.height;
        dica.style.left = (100 * x).toFixed(2) + '%'; dica.style.top = (100 * (y < 0.25 ? (a.bottom - q.top) / q.height : y)).toFixed(2) + '%';
        dica.style.transform = `translate(${x > 0.7 ? '-85%' : x < 0.25 ? '-15%' : '-50%'}, ${y < 0.25 ? '14px' : 'calc(-100% - 10px)'})`;
      };
      quadro.addEventListener('pointermove', mostrar);
      quadro.addEventListener('pointerdown', mostrar);
      quadro.addEventListener('pointerleave', () => { dica.hidden = true; });
      return refs;
    },

    final({ refs }) {
      const { L8, L4, pinta, nums, passos, marcadores, celulas, posCel, chipsBits, nPares } = refs;
      nPares.textContent = site.fmt(F.probe.items);
      L8.v = F.pooled.e8; L8.lo = F.pooled.c8[0]; L8.hi = F.pooled.c8[1]; pinta(L8);
      L4.v = F.pooled.e4; L4.lo = F.pooled.c4[0]; L4.hi = F.pooled.c4[1]; pinta(L4);
      celulas.forEach((c, i) => { c.setAttribute('x', posCel[2][i].x); c.setAttribute('width', posCel[2][i].w); });
      chipsBits.forEach((b, i) => { b.r.setAttribute('fill', i === 2 ? 'var(--nanquim)' : 'transparent'); b.tx.setAttribute('fill', i === 2 ? 'var(--papel)' : 'var(--sepia)'); });
      nums[0].textContent = sg(site, F.pooled.e8, 1);
      nums[1].textContent = site.fmt(F.gap, 1);
      nums[2].textContent = site.fmt(3.1, 1); nums[3].textContent = site.fmt(3.5, 1);
      passos.forEach((p, i) => { p.classList.toggle('ativo', i === 2); p.classList.toggle('feito', i < 2); });
      marcadores.forEach((m) => { m.g.style.opacity = 1; });
    },

    animar({ gsap, refs, t }) {
      const { ouros, azulC, arcos, regioes, rotulos, caixa, gChips, tMapa, tCtl, nPares, cont, modelo, celulas, posCel, chipsBits, faixa, faixaRot, L8, L4, pinta, marcadores, qRot, vidros, nums, passos, esquema, gMapa, gOuro, gAzul, gTit } = refs;
      const tl = gsap.timeline({ paused: true });
      const passo = (k) => passos.forEach((p, i) => { p.classList.toggle('ativo', i === k); p.classList.toggle('feito', i < k); });
      const fmt = (v) => site.fmt(v);
      const bitsAtivo = (k) => chipsBits.forEach((b, i) => {
        b.r.setAttribute('fill', i === k ? 'var(--nanquim)' : 'transparent');
        b.tx.setAttribute('fill', i === k ? 'var(--papel)' : 'var(--sepia)');
      });
      const nivelAte = (L, v, lo, hi, pos, dur) => {
        const o = { v: L.v, lo: L.lo, hi: L.hi };
        tl.to(o, { v, duration: dur, ease: 'power2.inOut', onUpdate() { L.v = o.v; pinta(L); } }, pos);
        tl.to(o, { lo, hi, duration: 0.6, ease: 'power2.out', onUpdate() { L.lo = o.lo; L.hi = o.hi; pinta(L); } }, pos + dur);
      };

      // starting state
      L8.v = 0; L8.lo = 0; L8.hi = 0; pinta(L8);
      L4.v = 0; L4.lo = 0; L4.hi = 0; pinta(L4);
      gsap.set(regioes ? Object.values(regioes) : [], { opacity: 0 });
      gsap.set([...ouros.map((o) => o.c), ...azulC.map((a) => a.c)], { opacity: 0, scale: 0, transformOrigin: '50% 50%' });
      gsap.set(rotulos, { opacity: 0 });
      gsap.set([caixa, gChips, tMapa, tCtl, esquema], { opacity: 0 });
      gsap.set(cont, { opacity: 0 });
      gsap.set(modelo, { opacity: 0 });
      gsap.set(faixa, { opacity: 0 }); gsap.set(faixaRot, { opacity: 0 });
      gsap.set(vidros, { opacity: 0 });
      gsap.set([L8.g, L4.g], { opacity: 0 });
      gsap.set(marcadores.map((m) => m.g), { opacity: 0, y: -26 });
      gsap.set(qRot, { opacity: 0 });
      gsap.set([...refs.dirs, refs.gEsc], { opacity: 0 });
      gsap.set(arcos.map((a) => a.p), { opacity: 0 });
      nums.forEach((n) => { n.textContent = fmt(0); });
      nums[0].textContent = '+' + site.fmt(0, 1); nums[1].textContent = site.fmt(0, 1); nums[2].textContent = site.fmt(0, 1); nums[3].textContent = site.fmt(0, 1);
      nPares.textContent = fmt(0);
      celulas.forEach((c, i) => { c.setAttribute('x', posCel[0][i].x); c.setAttribute('width', posCel[0][i].w); });
      tl.call(() => { passo(-1); bitsAtivo(0); }, null, 0);

      // 1. two clouds of facts, then the pairs
      Object.values(regioes).forEach((r, i) => { tl.to(r, { opacity: 1, duration: 0.5 }, 0.1 + i * 0.08); });
      tl.to([tMapa, tCtl, esquema], { opacity: 1, duration: 0.5 }, 0.3);
      tl.to(caixa, { opacity: 1, duration: 0.5 }, 0.4);
      tl.to(gChips, { opacity: 1, duration: 0.5 }, 0.6);
      tl.to(ouros.map((o) => o.c), { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', stagger: { each: 0.0009, from: 'random' } }, 0.5);
      tl.to(azulC.map((a) => a.c), { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', stagger: { each: 0.0009, from: 'random' } }, 0.7);
      tl.to(rotulos, { opacity: 1, duration: 0.4, stagger: 0.12 }, 1.5);
      tl.call(() => passo(0), null, 2.2);
      tl.to(cont, { opacity: 1, duration: 0.4 }, 2.2);
      const o = { n: 0 };
      tl.to(o, { n: F.probe.items, duration: 1.8, ease: 'power2.out', onUpdate() { nPares.textContent = fmt(Math.round(o.n)); } }, 2.4);
      arcos.forEach((a, i) => {
        const len = a.p.getTotalLength();
        a.p.style.strokeDasharray = len;
        tl.set(a.p, { strokeDashoffset: len, opacity: 1 }, 2.4 + i * 0.065);
        tl.to(a.p, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.inOut' }, 2.4 + i * 0.065);
        tl.to(a.p, { opacity: 0, duration: 0.5 }, 3.6 + i * 0.065);
        tl.to([a.o.c, a.a.c], { attr: { r: refs.G.raio * 2.1 }, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, 2.8 + i * 0.065);
      });

      // 2. 8-bit
      tl.call(() => { passo(1); bitsAtivo(1); }, null, 5.2);
      tl.to(modelo, { opacity: 1, duration: 0.4 }, 5.1);
      celulas.forEach((c, i) => { tl.to(c, { attr: { x: posCel[1][i].x, width: posCel[1][i].w }, duration: 0.6, ease: 'power2.inOut' }, 5.5); });
      tl.to(vidros[0], { opacity: 1, duration: 0.4 }, 5.3);
      tl.to([faixa, faixaRot, refs.dirs[0], refs.dirs[1], refs.gEsc], { opacity: 1, duration: 0.5 }, 5.4);
      tl.to(vidros[1], { opacity: 0.45, duration: 0.4 }, 5.3);
      tl.to(L8.g, { opacity: 1, duration: 0.3 }, 5.7);
      nivelAte(L8, F.pooled.e8, F.pooled.c8[0], F.pooled.c8[1], 5.8, 1.1);
      nums[0].textContent = site.fmt(0, 1);
      contar(tl, nums[0], Math.round(F.pooled.e8 * 10), 6.2, 0.7, (v) => '+' + site.fmt(v / 10, 1));
      contar(tl, nums[1], Math.round(F.gap * 10), 6.5, 0.8, (v) => site.fmt(v / 10, 1));

      // 3. 4-bit
      tl.call(() => { passo(2); bitsAtivo(2); }, null, 8.4);
      celulas.forEach((c, i) => { tl.to(c, { attr: { x: posCel[2][i].x, width: posCel[2][i].w }, duration: 0.6, ease: 'power2.inOut' }, 8.5); });
      tl.to(vidros[1], { opacity: 1, duration: 0.3 }, 8.5);
      tl.to(L4.g, { opacity: 1, duration: 0.3 }, 8.9);
      nivelAte(L4, F.pooled.e4, F.pooled.c4[0], F.pooled.c4[1], 9.0, 1.0);
      tl.to(marcadores.map((m) => m.g), { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.14 }, 10.4);
      tl.to(qRot, { opacity: 1, duration: 0.4 }, 10.9);
      contar(tl, nums[2], Math.round(3.1 * 10), 10.5, 0.8, (v) => site.fmt(v / 10, 1));
      contar(tl, nums[3], Math.round(3.5 * 10), 10.5, 0.8, (v) => site.fmt(v / 10, 1));
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
