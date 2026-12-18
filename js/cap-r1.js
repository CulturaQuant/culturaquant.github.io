// Result 1. A forest plot read like a spirit level. One row per measurable model at 8-bit: the bubble is the
// differential erosion (cultural drop minus control drop, Table 4) and the whisker its 95% interval, which grows out of
// the bubble and crosses the zero line in every row. Then the pooled row (+0.2 pp [-0.4, 0.7]) lands inside a green band
// that stands for the gap the design can rule out (about 1.8 pp, either side), and two of the paper's checks follow: the
// 286 pairs whose sitelink counts differ by at most two, and all 11 models. The margin check (-0.006 nats) is a note,
// because it is in nats and not in points. All numbers are the paper's (Table 4 and Section 5).
import { ligar, esc, sg, intervalo } from './cap-base.js';

const DIC = {
  en: {
    cab: 'Differential erosion at 8-bit, in percentage points, with 95% intervals',
    grupos: ['6 measurable models', 'Pooled', 'Checks of the null'],
    agrupado: 'Pooled',
    checks: { tight: '286 closest pairs', all11: 'All 11 models' },
    tightDesc: 'pairs whose sitelink counts differ by at most two', all11Desc: 'every model, with no selection on full-precision accuracy',
    faixa: 'gaps beyond about 1.8 pp are excluded',
    esq: 'Brazilian erode slower', dir: 'Brazilian erode faster', zero: 'same rate',
    margem: (v) => `Replacing accuracy with the log-probability margin gives ${v} nats.`,
    cruza: 'The interval crosses zero.',
    replay: 'Play again',
    legenda: 'Each bubble is the estimate and each whisker its 95% interval, as in Table 4 of the paper. The green band is the pooled gap that the design can rule out. The checks are the ones reported in Section 5.',
    dica: (n, v, c, x) => `<b>${n}</b> ${v} pp ${c}. <i>${x}</i>`,
    alt: 'A plot of the 8-bit differential erosion of six models. Every interval crosses zero: Qwen2.5-1.5B at minus 0.2, Qwen2.5-3B at plus 0.8, Qwen2.5-7B at plus 0.2, Qwen3-1.7B at minus 0.7, Qwen3-4B at plus 0.6 and Phi-3.5-mini at plus 0.5 percentage points. The pooled value is plus 0.2 with an interval from minus 0.4 to 0.7, inside a band of 1.8 points on either side that the design can rule out. Two checks agree: minus 0.4 on the 286 closest pairs and plus 0.0 over all 11 models.',
  },
  pt: {
    cab: 'Erosão diferencial com 8 bits, em pontos percentuais, com intervalos de 95%',
    grupos: ['6 modelos mensuráveis', 'Agrupado', 'Verificações do resultado nulo'],
    agrupado: 'Agrupado',
    checks: { tight: '286 pares mais próximos', all11: 'Todos os 11 modelos' },
    tightDesc: 'pares cujas contagens de sitelinks diferem em no máximo dois', all11Desc: 'todos os modelos, sem seleção pela acurácia em precisão total',
    faixa: 'diferenças acima de cerca de 1,8 p.p. são excluídas',
    esq: 'brasileiros se perdem menos', dir: 'brasileiros se perdem mais', zero: 'mesmo ritmo',
    margem: (v) => `Trocar a acurácia pela margem de log-probabilidade dá ${v} nats.`,
    cruza: 'O intervalo cruza o zero.',
    replay: 'Ver de novo',
    legenda: 'Cada bolha é a estimativa e cada traço, o intervalo de 95%, como na Tabela 4 do artigo. A faixa verde é a diferença agrupada que o desenho consegue excluir. As verificações são as relatadas na Seção 5.',
    dica: (n, v, c, x) => `<b>${n}</b> ${v} p.p. ${c}. <i>${x}</i>`,
    alt: 'Um gráfico da erosão diferencial com 8 bits de seis modelos. Todo intervalo cruza o zero: Qwen2.5-1.5B em menos 0,2, Qwen2.5-3B em mais 0,8, Qwen2.5-7B em mais 0,2, Qwen3-1.7B em menos 0,7, Qwen3-4B em mais 0,6 e Phi-3.5-mini em mais 0,5 ponto percentual. O valor agrupado é mais 0,2, com intervalo de menos 0,4 a 0,7, dentro de uma faixa de 1,8 ponto para cada lado que o desenho consegue excluir. Duas verificações concordam: menos 0,4 nos 286 pares mais próximos e mais 0,0 nos 11 modelos.',
  },
  es: {
    cab: 'Erosión diferencial con 8 bits, en puntos porcentuales, con intervalos de 95%',
    grupos: ['6 modelos medibles', 'Agrupado', 'Verificaciones del resultado nulo'],
    agrupado: 'Agrupado',
    checks: { tight: '286 pares más cercanos', all11: 'Los 11 modelos' },
    tightDesc: 'pares cuyos conteos de sitelinks difieren en un máximo de dos', all11Desc: 'todos los modelos, sin selección por exactitud con precisión completa',
    faixa: 'las diferencias superiores a cerca de 1,8 pp se excluyen',
    esq: 'los brasileños se pierden menos', dir: 'los brasileños se pierden más', zero: 'mismo ritmo',
    margem: (v) => `Cambiar la exactitud por el margen de log-probabilidad da ${v} nats.`,
    cruza: 'El intervalo cruza el cero.',
    replay: 'Ver otra vez',
    legenda: 'Cada burbuja es la estimación y cada trazo su intervalo de 95%, como en la Tabla 4 del artículo. La banda verde es la diferencia agrupada que el diseño puede excluir. Las verificaciones son las reportadas en la Sección 5.',
    dica: (n, v, c, x) => `<b>${n}</b> ${v} pp ${c}. <i>${x}</i>`,
    alt: 'Un gráfico de la erosión diferencial con 8 bits de seis modelos. Todo intervalo cruza el cero: Qwen2.5-1.5B en menos 0,2, Qwen2.5-3B en más 0,8, Qwen2.5-7B en más 0,2, Qwen3-1.7B en menos 0,7, Qwen3-4B en más 0,6 y Phi-3.5-mini en más 0,5 puntos porcentuales. El valor agrupado es más 0,2, con intervalo de menos 0,4 a 0,7, dentro de una banda de 1,8 puntos a cada lado que el diseño puede excluir. Dos verificaciones coinciden: menos 0,4 en los 286 pares más cercanos y más 0,0 en los 11 modelos.',
  },
};

const MIN = -3, MAX = 3;
const pct = (v) => (100 * (v - MIN)) / (MAX - MIN);

export function iniciar(figura, site) {
  const F = site.fatos;
  const cfg = {
    nome: 'r1', css: ['cap-r1'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 640 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t }) {
      const unidade = site.lingua === 'pt' ? 'p.p.' : 'pp';
      const linha = (cls, nome, ponto, ci, extra = '') => `
        <div class="r1-linha ${cls}" ${extra}>
          <div class="r1-nome">${nome}</div>
          <div class="r1-pista">
            <i class="r1-int" style="left:${pct(ci[0]).toFixed(2)}%;width:${(pct(ci[1]) - pct(ci[0])).toFixed(2)}%;transform-origin:${(100 * (ponto - ci[0]) / (ci[1] - ci[0])).toFixed(1)}% 50%"></i>
            <i class="r1-cap r1-cap-a" style="left:${pct(ci[0]).toFixed(2)}%"></i><i class="r1-cap r1-cap-b" style="left:${pct(ci[1]).toFixed(2)}%"></i>
            <i class="r1-bolha" style="left:${pct(ponto).toFixed(2)}%"></i>
          </div>
          <div class="r1-val cc-num"><b>${sg(site, ponto, 1, cls.includes('r1-zero0'))}</b> <span>${intervalo(site, ci[0], ci[1])}</span></div>
        </div>`;
      const modelos = F.models6.map((m, i) => linha('r1-modelo', esc(m.name), m.e8, m.c8, `data-i="${i}"`)).join('');
      const eixoMarcas = [-3, -2, -1, 0, 1, 2, 3].map((v) => `<span style="left:${pct(v).toFixed(2)}%" class="${v === 0 ? 'z' : ''}">${v < 0 ? '\u2212' : v > 0 ? '+' : ''}${site.fmt(Math.abs(v), 0)}</span>`).join('');
      vista.innerHTML = `
        <div class="r1-cab">${esc(t.cab)}</div>
        <div class="r1-grade">
          <div class="r1-grupo">${esc(t.grupos[0])}</div>
          ${modelos}
          <div class="r1-grupo r1-grupo-2">${esc(t.grupos[1])}</div>
          <div class="r1-linha r1-pool" data-i="6">
            <div class="r1-nome"><b>${esc(t.agrupado)}</b></div>
            <div class="r1-pista">
              <i class="r1-faixa" style="left:${pct(-F.gap).toFixed(2)}%;width:${(pct(F.gap) - pct(-F.gap)).toFixed(2)}%"></i>
              <span class="r1-faixa-rot">${esc(t.faixa)}</span>
              <i class="r1-int" style="left:${pct(F.pooled.c8[0]).toFixed(2)}%;width:${(pct(F.pooled.c8[1]) - pct(F.pooled.c8[0])).toFixed(2)}%;transform-origin:${(100 * (F.pooled.e8 - F.pooled.c8[0]) / (F.pooled.c8[1] - F.pooled.c8[0])).toFixed(1)}% 50%"></i>
              <i class="r1-cap r1-cap-a" style="left:${pct(F.pooled.c8[0]).toFixed(2)}%"></i><i class="r1-cap r1-cap-b" style="left:${pct(F.pooled.c8[1]).toFixed(2)}%"></i>
              <i class="r1-bolha r1-bolha-g" style="left:${pct(F.pooled.e8).toFixed(2)}%"></i>
            </div>
            <div class="r1-val cc-num"><b>${sg(site, F.pooled.e8, 1)}</b> <span>${intervalo(site, F.pooled.c8[0], F.pooled.c8[1])}</span></div>
          </div>
          <div class="r1-grupo r1-grupo-3">${esc(t.grupos[2])}</div>
          ${linha('r1-teste r1-zero0', esc(t.checks.tight), F.checks.tight.v, F.checks.tight.c, 'data-i="7"')}
          ${linha('r1-teste r1-zero0', esc(t.checks.all11), F.checks.all11.v, F.checks.all11.c, 'data-i="8"')}
          <div class="r1-linha r1-eixo-linha">
            <div class="r1-nome"></div>
            <div class="r1-eixo">${eixoMarcas}<span class="r1-un">${unidade}</span></div>
            <div class="r1-val"></div>
          </div>
          <div class="r1-linha r1-sentido">
            <div class="r1-nome"></div>
            <div class="r1-sent"><span>\u2190 ${esc(t.esq)}</span><span>${esc(t.dir)} \u2192</span></div>
            <div class="r1-val"></div>
          </div>
        </div>
        <p class="r1-margem cc-num">${esc(t.margem(sg(site, F.checks.margin, 3)))}</p>
        <div class="cc-dica" role="tooltip" hidden></div>`;
      const linhas = [...vista.querySelectorAll('.r1-linha[data-i]')];
      const dados = [
        ...F.models6.map((m) => ({ n: m.name, v: m.e8, c: m.c8, x: t.cruza })),
        { n: t.agrupado, v: F.pooled.e8, c: F.pooled.c8, x: t.cruza },
        { n: t.checks.tight, v: F.checks.tight.v, c: F.checks.tight.c, x: t.tightDesc },
        { n: t.checks.all11, v: F.checks.all11.v, c: F.checks.all11.c, x: t.all11Desc },
      ];
      const dica = vista.querySelector('.cc-dica');
      linhas.forEach((l, k) => {
        const d = dados[Number(l.dataset.i)];
        const mostrar = () => {
          dica.innerHTML = t.dica(esc(d.n), sg(site, d.v, 1, k >= 7), intervalo(site, d.c[0], d.c[1]), esc(d.x));
          dica.hidden = false;
          const q = vista.getBoundingClientRect(), a = l.getBoundingClientRect();
          dica.style.left = '50%'; dica.style.top = (a.top - q.top).toFixed(0) + 'px';
          dica.style.transform = 'translate(-50%, -105%)';
        };
        l.addEventListener('pointerenter', mostrar);
        l.addEventListener('pointerleave', () => { dica.hidden = true; });
      });
      return {
        linhas,
        cab: vista.querySelector('.r1-cab'),
        grupos: [...vista.querySelectorAll('.r1-grupo')],
        eixo: vista.querySelector('.r1-eixo-linha'), sent: vista.querySelector('.r1-sentido'),
        margem: vista.querySelector('.r1-margem'),
        faixa: vista.querySelector('.r1-faixa'), faixaRot: vista.querySelector('.r1-faixa-rot'),
      };
    },

    final() {},

    animar({ gsap, refs }) {
      const { linhas, cab, grupos, eixo, sent, margem, faixa, faixaRot } = refs;
      const tl = gsap.timeline({ paused: true });
      const partes = (l) => ({ int: l.querySelector('.r1-int'), caps: l.querySelectorAll('.r1-cap'), bolha: l.querySelector('.r1-bolha'), val: l.querySelector('.r1-val') });
      gsap.set([cab, eixo, sent, margem, ...grupos], { opacity: 0 });
      gsap.set(faixa, { opacity: 0, scaleX: 0, transformOrigin: '50% 50%' });
      gsap.set(faixaRot, { opacity: 0 });
      linhas.forEach((l) => {
        const p = partes(l);
        if (!p.int) return;
        gsap.set(p.int, { scaleX: 0 });
        gsap.set(p.caps, { opacity: 0 });
        gsap.set(p.bolha, { scale: 0, opacity: 0 });
        gsap.set(l.querySelector('.r1-nome'), { opacity: 0, x: -8 });
        gsap.set(p.val, { opacity: 0 });
      });
      const modelos = linhas.filter((l) => l.classList.contains('r1-modelo'));
      const pool = linhas.find((l) => l.classList.contains('r1-pool'));
      const testes = linhas.filter((l) => l.classList.contains('r1-teste'));
      const revelar = (l, pos) => {
        const p = partes(l);
        tl.to(l.querySelector('.r1-nome'), { opacity: 1, x: 0, duration: 0.4 }, pos);
        tl.to(p.bolha, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2.2)' }, pos + 0.1);
        tl.to(p.int, { scaleX: 1, duration: 0.7, ease: 'power2.out' }, pos + 0.45);
        tl.to(p.caps, { opacity: 1, duration: 0.25 }, pos + 0.9);
        tl.to(p.val, { opacity: 1, duration: 0.4 }, pos + 0.6);
      };
      tl.to([cab, eixo, sent], { opacity: 1, duration: 0.5 }, 0);
      tl.to(grupos[0], { opacity: 1, duration: 0.4 }, 0.2);
      modelos.forEach((l, i) => revelar(l, 0.5 + i * 0.42));
      tl.to(grupos[1], { opacity: 1, duration: 0.4 }, 3.4);
      tl.to(faixa, { opacity: 1, scaleX: 1, duration: 0.8, ease: 'power2.out' }, 3.6);
      tl.to(faixaRot, { opacity: 1, duration: 0.5 }, 4.2);
      revelar(pool, 3.9);
      tl.to(grupos[2], { opacity: 1, duration: 0.4 }, 5.5);
      testes.forEach((l, i) => revelar(l, 5.7 + i * 0.5));
      tl.to(margem, { opacity: 1, duration: 0.6 }, 7.2);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
