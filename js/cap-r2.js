// Result 2. The same level, now standing up. Each column is one measurable model (and a seventh for the pooled value).
// A hollow bubble marks where the model sat at 8-bit, near zero. Then the models are quantized to 4-bit and each bubble
// climbs or falls to its 4-bit differential erosion with its 95% interval (Table 4): the three Qwen2.5 models rise to
// +3.5, +3.1 and +3.1 pp and turn red because their intervals exclude zero, Qwen3-1.7B falls to -3.6 pp (green, it
// erodes the Brazilian items more slowly), Qwen3-4B and Phi-3.5-mini cross zero, and the pooled value ends at +0.7 pp
// [-0.1, 1.6] and still crosses zero. Numbers are the paper's (Table 4). The whiskers and positions are the data.
import { ligar, esc, sg, intervalo } from './cap-base.js';

const DIC = {
  en: {
    cab: 'Differential erosion at 4-bit, in percentage points, with 95% intervals',
    leg: ['8-bit', '4-bit, interval crosses zero', '4-bit, Brazilian erode faster', '4-bit, Brazilian erode slower'],
    zonaMais: 'Brazilian erode faster', zonaMenos: 'Brazilian erode slower',
    familias: ['Qwen2.5', 'Qwen3', 'Phi-3.5'], tamanhos: ['1.5B', '3B', '7B', '1.7B', '4B', 'mini'], agrupado: 'Pooled',
    replay: 'Play again',
    excl: 'The interval excludes zero.', cruza: 'The interval crosses zero.',
    legenda: 'Each hollow bubble is the model at 8-bit and each solid bubble the same model at 4-bit, with its 95% interval, as in Table 4 of the paper. Positive means the Brazilian items erode faster than their controls.',
    dica: (n, a, ca, b, cb, x) => `<b>${n}</b> 8-bit ${a} pp ${ca}, 4-bit ${b} pp ${cb}. <i>${x}</i>`,
    alt: 'A vertical plot of the differential erosion of six models and their pooled value, moving from 8-bit to 4-bit. At 8-bit every bubble sits near zero. At 4-bit the three Qwen2.5 models rise to plus 3.5, 3.1 and 3.1 percentage points, with intervals that exclude zero. Qwen3-1.7B falls to minus 3.6, also excluding zero, so it erodes the Brazilian items more slowly. Qwen3-4B reads 0.0 and Phi-3.5-mini minus 1.7, both with intervals that cross zero. The pooled value is plus 0.7 with an interval from minus 0.1 to 1.6 and still crosses zero.',
  },
  pt: {
    cab: 'Erosão diferencial com 4 bits, em pontos percentuais, com intervalos de 95%',
    leg: ['8 bits', '4 bits, intervalo cruza o zero', '4 bits, brasileiros se perdem mais', '4 bits, brasileiros se perdem menos'],
    zonaMais: 'brasileiros se perdem mais', zonaMenos: 'brasileiros se perdem menos',
    familias: ['Qwen2.5', 'Qwen3', 'Phi-3.5'], tamanhos: ['1.5B', '3B', '7B', '1.7B', '4B', 'mini'], agrupado: 'Agrupado',
    replay: 'Ver de novo',
    excl: 'O intervalo exclui o zero.', cruza: 'O intervalo cruza o zero.',
    legenda: 'Cada bolha vazada é o modelo com 8 bits e cada bolha cheia, o mesmo modelo com 4 bits, com o intervalo de 95%, como na Tabela 4 do artigo. Positivo significa que os itens brasileiros se perdem mais rápido que seus controles.',
    dica: (n, a, ca, b, cb, x) => `<b>${n}</b> 8 bits ${a} p.p. ${ca}, 4 bits ${b} p.p. ${cb}. <i>${x}</i>`,
    alt: 'Um gráfico vertical da erosão diferencial de seis modelos e do valor agrupado, passando de 8 para 4 bits. Com 8 bits toda bolha fica perto do zero. Com 4 bits os três modelos Qwen2.5 sobem para mais 3,5, 3,1 e 3,1 pontos percentuais, com intervalos que excluem o zero. O Qwen3-1.7B desce para menos 3,6, também excluindo o zero, de modo que perde os itens brasileiros mais devagar. O Qwen3-4B marca 0,0 e o Phi-3.5-mini menos 1,7, ambos com intervalos que cruzam o zero. O valor agrupado é mais 0,7, com intervalo de menos 0,1 a 1,6, e ainda cruza o zero.',
  },
  es: {
    cab: 'Erosión diferencial con 4 bits, en puntos porcentuales, con intervalos de 95%',
    leg: ['8 bits', '4 bits, el intervalo cruza el cero', '4 bits, los brasileños se pierden más', '4 bits, los brasileños se pierden menos'],
    zonaMais: 'los brasileños se pierden más', zonaMenos: 'los brasileños se pierden menos',
    familias: ['Qwen2.5', 'Qwen3', 'Phi-3.5'], tamanhos: ['1.5B', '3B', '7B', '1.7B', '4B', 'mini'], agrupado: 'Agrupado',
    replay: 'Ver otra vez',
    excl: 'El intervalo excluye el cero.', cruza: 'El intervalo cruza el cero.',
    legenda: 'Cada burbuja hueca es el modelo con 8 bits y cada burbuja llena, el mismo modelo con 4 bits, con su intervalo de 95%, como en la Tabla 4 del artículo. Positivo significa que los ítems brasileños se erosionan más rápido que sus controles.',
    dica: (n, a, ca, b, cb, x) => `<b>${n}</b> 8 bits ${a} pp ${ca}, 4 bits ${b} pp ${cb}. <i>${x}</i>`,
    alt: 'Un gráfico vertical de la erosión diferencial de seis modelos y del valor agrupado, al pasar de 8 a 4 bits. Con 8 bits toda burbuja queda cerca del cero. Con 4 bits los tres modelos Qwen2.5 suben a más 3,5, 3,1 y 3,1 puntos porcentuales, con intervalos que excluyen el cero. Qwen3-1.7B baja a menos 3,6, también excluyendo el cero, por lo que erosiona los ítems brasileños más despacio. Qwen3-4B marca 0,0 y Phi-3.5-mini menos 1,7, ambos con intervalos que cruzan el cero. El valor agrupado es más 0,7, con intervalo de menos 0,1 a 1,6, y aún cruza el cero.',
  },
};

const RANGO = 7;                       // the axis runs from -7 to +7 pp
const topo = (v) => 50 - (v / RANGO) * 50;   // percent from the top of the plot
const lerp = (a, b, u) => a + (b - a) * u;
const clase = (c) => (c[0] > 0 ? 'pos' : c[1] < 0 ? 'neg' : 'zer');

export function iniciar(figura, site) {
  const F = site.fatos;
  let P = null, cols = null;
  const dados = () => [
    ...F.models6.map((m) => ({ nome: m.name, e8: m.e8, c8: m.c8, e4: m.e4, c4: m.c4 })),
    { nome: 'pool', e8: F.pooled.e8, c8: F.pooled.c8, e4: F.pooled.e4, c4: F.pooled.c4 },
  ];

  function aplicar() {
    if (!cols) return;
    const D = dados();
    D.forEach((d, i) => {
      const u = P.u[i], c = cols[i];
      const v = lerp(d.e8, d.e4, u), lo = lerp(d.c8[0], d.c4[0], u), hi = lerp(d.c8[1], d.c4[1], u);
      c.bolha.style.top = topo(v) + '%';
      c.int.style.top = topo(hi) + '%'; c.int.style.height = (topo(lo) - topo(hi)) + '%';
      c.capA.style.top = topo(hi) + '%'; c.capB.style.top = topo(lo) + '%';
      c.num.style.top = topo(v) + '%';
      c.fim.style.opacity = Math.max(0, (u - 0.7) / 0.3) * P.cor;
    });
  }

  const cfg = {
    nome: 'r2', css: ['cap-r2'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 560 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t }) {
      const D = dados();
      const ticks = [-6, -4, -2, 0, 2, 4, 6];
      const colunas = D.map((d, i) => {
        const k = clase(d.c4);
        return `
        <div class="r2-col" data-i="${i}">
          <i class="r2-f-int" style="top:${topo(d.c8[1])}%;height:${topo(d.c8[0]) - topo(d.c8[1])}%"></i>
          <i class="r2-f-bolha" style="top:${topo(d.e8)}%"></i>
          <i class="r2-int"></i><i class="r2-cap r2-cap-a"></i><i class="r2-cap r2-cap-b"></i>
          <i class="r2-bolha"><u class="r2-b-ini"></u><u class="r2-b-fim r2-b-${k}"></u></i>
          <span class="r2-num cc-num r2-n-${k}">${sg(site, d.e4, 1)}</span>
        </div>`;
      }).join('');
      const nomes = D.map((d, i) => (i < 6 ? `<span class="r2-tam">${esc(t.tamanhos[i])}</span>` : `<span class="r2-tam r2-tam-pool">${esc(t.agrupado)}</span>`)).join('');
      vista.innerHTML = `
        <div class="r2-cab">${esc(t.cab)}</div>
        <ul class="r2-leg" aria-hidden="true">
          <li><i class="r2-lb r2-lb-fant"></i>${esc(t.leg[0])}</li>
          <li><i class="r2-lb r2-lb-zer"></i>${esc(t.leg[1])}</li>
          <li><i class="r2-lb r2-lb-pos"></i>${esc(t.leg[2])}</li>
          <li><i class="r2-lb r2-lb-neg"></i>${esc(t.leg[3])}</li>
        </ul>
        <div class="r2-plot">
          <div class="r2-y">${ticks.map((v) => `<span style="top:${topo(v)}%" class="${v === 0 ? 'z' : ''}">${v < 0 ? '\u2212' : v > 0 ? '+' : ''}${site.fmt(Math.abs(v), 0)}</span>`).join('')}</div>
          <div class="r2-area">
            <div class="r2-zona r2-zona-mais"><span>${esc(t.zonaMais)}</span></div>
            <div class="r2-zona r2-zona-menos"><span>${esc(t.zonaMenos)}</span></div>
            <div class="r2-grade">${ticks.map((v) => `<i style="top:${topo(v)}%" class="${v === 0 ? 'z' : ''}"></i>`).join('')}</div>
            <div class="r2-cols">${colunas}</div>
          </div>
          <div class="r2-vazio"></div>
          <div class="r2-rodape">
            <div class="r2-nomes">${nomes}</div>
            <div class="r2-fams">
              <span class="r2-fam r2-fam-q25" style="grid-column: 1 / span 3"><b>${esc(t.familias[0])}</b></span>
              <span class="r2-fam" style="grid-column: 4 / span 2"><b>${esc(t.familias[1])}</b></span>
              <span class="r2-fam" style="grid-column: 6 / span 1"><b>${esc(t.familias[2])}</b></span>
              <span class="r2-fam r2-fam-pool" style="grid-column: 7 / span 1"></span>
            </div>
          </div>
        </div>
        <div class="cc-dica" role="tooltip" hidden></div>`;
      cols = [...vista.querySelectorAll('.r2-col')].map((c) => ({
        el: c, int: c.querySelector('.r2-int'), capA: c.querySelector('.r2-cap-a'), capB: c.querySelector('.r2-cap-b'),
        bolha: c.querySelector('.r2-bolha'), fim: c.querySelector('.r2-b-fim'), num: c.querySelector('.r2-num'),
        fant: c.querySelector('.r2-f-bolha'), fantInt: c.querySelector('.r2-f-int'),
      }));
      P = { u: [1, 1, 1, 1, 1, 1, 1], cor: 1 };
      aplicar();
      // tips
      const dica = vista.querySelector('.cc-dica');
      cols.forEach((c, i) => {
        const d = D[i];
        const mostrar = () => {
          const k = clase(d.c4);
          const nome = i < 6 ? `${t.familias[i < 3 ? 0 : i < 5 ? 1 : 2]} ${t.tamanhos[i]}` : t.agrupado;
          dica.innerHTML = t.dica(esc(nome), sg(site, d.e8, 1), intervalo(site, d.c8[0], d.c8[1]), sg(site, d.e4, 1), intervalo(site, d.c4[0], d.c4[1]), k === 'zer' ? t.cruza : t.excl);
          dica.hidden = false;
          const q = vista.getBoundingClientRect(), a = c.bolha.getBoundingClientRect();
          const x = (a.left + a.width / 2 - q.left) / q.width;
          dica.style.left = (100 * x).toFixed(1) + '%'; dica.style.top = (a.top - q.top).toFixed(0) + 'px';
          dica.style.transform = `translate(${x > 0.7 ? '-85%' : x < 0.25 ? '-15%' : '-50%'}, calc(-100% - 12px))`;
        };
        c.el.addEventListener('pointerenter', mostrar);
        c.el.addEventListener('pointerleave', () => { dica.hidden = true; });
      });
      return { cols, vista, plot: vista.querySelector('.r2-plot'), leg: vista.querySelector('.r2-leg'), cab: vista.querySelector('.r2-cab'), fams: vista.querySelectorAll('.r2-fam'), zonas: vista.querySelectorAll('.r2-zona span') };
    },

    final() { P = { u: [1, 1, 1, 1, 1, 1, 1], cor: 1 }; aplicar(); },

    animar({ gsap, refs }) {
      const { cols, cab, leg, fams } = refs;
      P = { u: [0, 0, 0, 0, 0, 0, 0], cor: 1 };
      aplicar();
      const tl = gsap.timeline({ paused: true, onUpdate: aplicar });
      gsap.set([cab, leg], { opacity: 0 });
      gsap.set(cols.map((c) => c.fant), { scale: 0, opacity: 0 });
      gsap.set(cols.map((c) => c.fantInt), { opacity: 0 });
      gsap.set(cols.map((c) => c.bolha), { scale: 0, opacity: 0 });
      gsap.set(cols.flatMap((c) => [c.int, c.capA, c.capB]), { opacity: 0 });
      gsap.set(cols.map((c) => c.num), { opacity: 0 });
      gsap.set(refs.zonas, { opacity: 0 });
      gsap.set(fams, { opacity: 0 });
      tl.to([cab, leg], { opacity: 1, duration: 0.5 }, 0);
      tl.to(refs.zonas, { opacity: 1, duration: 0.6 }, 0.3);
      tl.to(fams, { opacity: 1, duration: 0.5, stagger: 0.1 }, 0.4);
      // 8-bit: the hollow bubbles settle near zero
      tl.to(cols.map((c) => c.fant), { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2)', stagger: 0.07 }, 0.7);
      tl.to(cols.map((c) => c.fantInt), { opacity: 0.55, duration: 0.5, stagger: 0.07 }, 0.9);
      // the models are quantized: the solid bubbles appear on the hollow ones and climb to their 4-bit values
      tl.to(cols.map((c) => c.bolha), { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)', stagger: 0.05 }, 2.0);
      tl.to(cols.flatMap((c) => [c.int, c.capA, c.capB]), { opacity: 1, duration: 0.4 }, 2.3);
      const ordem = [0, 1, 2, 3, 4, 5, 6];
      const inicio = [2.9, 3.05, 3.2, 4.4, 4.55, 4.7, 5.9];
      ordem.forEach((i) => tl.to(P.u, { [i]: 1, duration: 1.15, ease: 'power2.inOut' }, inicio[i]));
      tl.to(cols.map((c) => c.num), { opacity: 1, duration: 0.5, stagger: 0.08 }, 3.9);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
