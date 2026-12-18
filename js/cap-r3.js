// Result 3. Seven columns, one per Wikidata sitelink band from the rarest (0-1) to the most popular (51-80). The top
// panel is the climb: full-precision cultural accuracy grows like a tide from 21.4% (the five-way chance floor is 20%)
// to 52.1% (Table 3). The bottom panel is what quantization takes away, pooled over the 6 measurable models (Table 5):
// the 8-bit drop of each band stays inside -1.0 to 1.3 pp and the 4-bit drop is scattered between 0.0 and 5.9 pp, so
// the drops do not climb with rarity or with anything else. Two faint bands show those two ranges, which are the
// paper's own words. All numbers are the paper's (Tables 3 and 5, Section 5).
import { ligar, esc, sg, contar } from './cap-base.js';

const DIC = {
  en: {
    cabA: 'Accuracy at full precision, in %', cabB: 'Accuracy drop after quantization, in percentage points',
    cabX: 'Wikidata sitelink band, from the rarest to the most popular',
    itens: 'cultural items', azar: 'chance, 20%',
    leg: [(a, b) => `8-bit, within ${a} to ${b} pp`, (a, b) => `4-bit, from ${a} to ${b} pp`],
    replay: 'Play again',
    legenda: 'Bars are the pooled cultural accuracy of the 6 measurable models at full precision (Table 3). Dots are the pooled drop in absolute cultural accuracy, not the control-adjusted differential (Table 5). The number under each band is its count of cultural items.',
    dica: (b, n, a, d8, d4) => `<b>Sitelink band ${b}.</b> ${n} cultural items, ${a}% at full precision. <i>Drop of ${d8} pp at 8-bit and ${d4} pp at 4-bit.</i>`,
    alt: 'Two panels over seven Wikidata sitelink bands from the rarest to the most popular. At full precision, cultural accuracy climbs from 21.4% in the rarest band, at the 20% chance floor, to 52.1% in the most popular. Below, the accuracy drop after quantization does not climb: at 8-bit it stays between minus 1.0 and 1.3 percentage points in every band, and at 4-bit it is scattered between 0.0 and 5.9, peaking in the 31 to 50 band.',
  },
  pt: {
    cabA: 'Acurácia em precisão total, em %', cabB: 'Queda de acurácia após a quantização, em pontos percentuais',
    cabX: 'Faixa de sitelinks do Wikidata, da mais rara à mais popular',
    itens: 'itens culturais', azar: 'acaso, 20%',
    leg: [(a, b) => `8 bits, entre ${a} e ${b} p.p.`, (a, b) => `4 bits, de ${a} a ${b} p.p.`],
    replay: 'Ver de novo',
    legenda: 'As barras são a acurácia cultural agrupada dos 6 modelos mensuráveis em precisão total (Tabela 3). Os pontos são a queda agrupada da acurácia cultural absoluta, não o diferencial ajustado pelo controle (Tabela 5). O número sob cada faixa é a contagem de itens culturais dela.',
    dica: (b, n, a, d8, d4) => `<b>Faixa de sitelinks ${b}.</b> ${n} itens culturais, ${a}% em precisão total. <i>Queda de ${d8} p.p. com 8 bits e ${d4} p.p. com 4 bits.</i>`,
    alt: 'Dois painéis sobre sete faixas de sitelinks do Wikidata, da mais rara à mais popular. Em precisão total, a acurácia cultural sobe de 21,4% na faixa mais rara, no piso do acaso de 20%, para 52,1% na mais popular. Abaixo, a queda de acurácia após a quantização não sobe: com 8 bits fica entre menos 1,0 e 1,3 ponto percentual em todas as faixas, e com 4 bits se espalha entre 0,0 e 5,9, com pico na faixa de 31 a 50.',
  },
  es: {
    cabA: 'Exactitud con precisión completa, en %', cabB: 'Caída de exactitud tras la cuantización, en puntos porcentuales',
    cabX: 'Banda de sitelinks de Wikidata, de la más rara a la más popular',
    itens: 'ítems culturales', azar: 'azar, 20%',
    leg: [(a, b) => `8 bits, entre ${a} y ${b} pp`, (a, b) => `4 bits, de ${a} a ${b} pp`],
    replay: 'Ver otra vez',
    legenda: 'Las barras son la exactitud cultural agrupada de los 6 modelos medibles con precisión completa (Tabla 3). Los puntos son la caída agrupada de la exactitud cultural absoluta, no el diferencial ajustado por el control (Tabla 5). El número bajo cada banda es su cantidad de ítems culturales.',
    dica: (b, n, a, d8, d4) => `<b>Banda de sitelinks ${b}.</b> ${n} ítems culturales, ${a}% con precisión completa. <i>Caída de ${d8} pp con 8 bits y ${d4} pp con 4 bits.</i>`,
    alt: 'Dos paneles sobre siete bandas de sitelinks de Wikidata, de la más rara a la más popular. Con precisión completa, la exactitud cultural sube de 21,4% en la banda más rara, en el piso del azar de 20%, a 52,1% en la más popular. Abajo, la caída de exactitud tras la cuantización no sube: con 8 bits se mantiene entre menos 1,0 y 1,3 puntos porcentuales en todas las bandas, y con 4 bits se dispersa entre 0,0 y 5,9, con máximo en la banda de 31 a 50.',
  },
};

const MAX_A = 60;                  // top panel axis, 0 to 60 %
const MIN_B = -2, MAX_B = 7;       // bottom panel axis, -2 to +7 pp
const pa = (v) => (100 * v) / MAX_A;
const pb = (v) => (100 * (v - MIN_B)) / (MAX_B - MIN_B);

export function iniciar(figura, site) {
  const F = site.fatos;
  const cfg = {
    nome: 'r3', css: ['cap-r3'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 560 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t, bucket }) {
      const B = F.bands;
      const d8 = B.map((b) => b.d8), d4 = B.map((b) => b.d4);
      const min8 = Math.min(...d8), max8 = Math.max(...d8), min4 = Math.min(...d4), max4 = Math.max(...d4);
      const tA = [0, 20, 40, 60], tB = [-2, 0, 2, 4, 6];
      const mostrarN = bucket === 'largo';
      const colsA = B.map((b, i) => `
        <div class="r3-col" data-i="${i}">
          <i class="r3-barra" style="height:${pa(b.acc).toFixed(2)}%"></i>
          <span class="r3-val cc-num" style="bottom:${pa(b.acc).toFixed(2)}%"><span class="r3-acc">${site.fmt(b.acc, 1)}</span>%</span>
        </div>`).join('');
      const colsB = B.map((b, i) => `
        <div class="r3-col" data-i="${i}">
          <i class="r3-haste r3-h8" style="${b.d8 >= 0 ? `bottom:${pb(0).toFixed(2)}%;height:${(pb(b.d8) - pb(0)).toFixed(2)}%` : `bottom:${pb(b.d8).toFixed(2)}%;height:${(pb(0) - pb(b.d8)).toFixed(2)}%`}"></i>
          <i class="r3-haste r3-h4" style="bottom:${pb(0).toFixed(2)}%;height:${(pb(b.d4) - pb(0)).toFixed(2)}%"></i>
          <i class="r3-pt r3-p8" style="bottom:${pb(b.d8).toFixed(2)}%"></i>
          <i class="r3-pt r3-p4" style="bottom:${pb(b.d4).toFixed(2)}%"></i>
          ${mostrarN ? `<span class="r3-v r3-v8 cc-num" style="bottom:${pb(b.d8).toFixed(2)}%;transform:translate(-50%, ${b.d8 >= 0 ? '-12px' : 'calc(100% + 12px)'})">${sg(site, b.d8, 1)}</span>
          <span class="r3-v r3-v4 cc-num" style="bottom:${pb(b.d4).toFixed(2)}%">${sg(site, b.d4, 1)}</span>` : ''}
        </div>`).join('');
      const rotulos = B.map((b) => `<div class="r3-rot"><b>${esc(b.b)}</b><span class="cc-num">${site.fmt(b.cult)}${mostrarN ? ' ' + esc(t.itens) : ''}</span></div>`).join('');
      vista.innerHTML = `
        <div class="r3-grade">
          <div class="r3-painel r3-A">
            <div class="r3-cab">${esc(t.cabA)}<span class="r3-azar-leg"><i></i>${esc(t.azar)}</span></div>
            <div class="r3-y r3-yA">${tA.map((v) => `<span style="bottom:${pa(v)}%">${site.fmt(v)}</span>`).join('')}</div>
            <div class="r3-area r3-areaA">
              <i class="r3-azar" style="bottom:${pa(20)}%"></i>
              ${tA.map((v) => `<i class="r3-gl" style="bottom:${pa(v)}%"></i>`).join('')}
              <div class="r3-cols">${colsA}</div>
            </div>
          </div>
          <div class="r3-painel r3-B">
            <div class="r3-cab">${esc(t.cabB)}</div>
            <ul class="r3-leg">
              <li><i class="r3-lb r3-lb8"></i>${esc(t.leg[0](sg(site, min8, 1).replace('+', ''), site.fmt(max8, 1)))}</li>
              <li><i class="r3-lb r3-lb4"></i>${esc(t.leg[1](site.fmt(min4, 1), site.fmt(max4, 1)))}</li>
            </ul>
            <div class="r3-y r3-yB">${tB.map((v) => `<span style="bottom:${pb(v)}%" class="${v === 0 ? 'z' : ''}">${v < 0 ? '\u2212' : v > 0 ? '+' : ''}${site.fmt(Math.abs(v), 0)}</span>`).join('')}</div>
            <div class="r3-area r3-areaB">
              <i class="r3-faixa r3-f8" style="bottom:${pb(min8)}%;height:${pb(max8) - pb(min8)}%"></i>
              <i class="r3-faixa r3-f4" style="bottom:${pb(min4)}%;height:${pb(max4) - pb(min4)}%"></i>
              ${tB.map((v) => `<i class="r3-gl ${v === 0 ? 'z' : ''}" style="bottom:${pb(v)}%"></i>`).join('')}
              <div class="r3-cols">${colsB}</div>
            </div>
          </div>
          <div class="r3-x"><div class="r3-rots">${rotulos}</div><div class="r3-xt"><span>\u2190</span> ${esc(t.cabX)} <span>\u2192</span></div></div>
        </div>
        <div class="cc-dica" role="tooltip" hidden></div>`;
      const colunas = [...vista.querySelectorAll('.r3-col')];
      const rots = [...vista.querySelectorAll('.r3-rot')];
      const dica = vista.querySelector('.cc-dica');
      const destacar = (i, on) => { for (const c of colunas) if (Number(c.dataset.i) === i) c.classList.toggle('r3-foco', on); rots[i].classList.toggle('r3-foco', on); };
      const mostrar = (i, alvo) => {
        const b = B[i];
        dica.innerHTML = t.dica(esc(b.b), site.fmt(b.cult), site.fmt(b.acc, 1), sg(site, b.d8, 1), sg(site, b.d4, 1));
        dica.hidden = false;
        const q = vista.getBoundingClientRect(), a = alvo.getBoundingClientRect();
        const x = (a.left + a.width / 2 - q.left) / q.width;
        dica.style.left = (100 * x).toFixed(1) + '%'; dica.style.top = (a.top - q.top + 4).toFixed(0) + 'px';
        dica.style.transform = `translate(${x > 0.7 ? '-85%' : x < 0.25 ? '-15%' : '-50%'}, calc(-100% - 8px))`;
      };
      colunas.forEach((c) => {
        const i = Number(c.dataset.i);
        c.addEventListener('pointerenter', () => { destacar(i, true); mostrar(i, c.closest('.r3-areaA') ? c : vista.querySelector('.r3-areaA .r3-col[data-i="' + i + '"]')); });
        c.addEventListener('pointerleave', () => { destacar(i, false); dica.hidden = true; });
      });
      return {
        barras: [...vista.querySelectorAll('.r3-barra')], vals: [...vista.querySelectorAll('.r3-val')], accs: [...vista.querySelectorAll('.r3-acc')],
        azar: vista.querySelector('.r3-azar'), azarRot: vista.querySelector('.r3-azar-leg'),
        f8: vista.querySelector('.r3-f8'), f4: vista.querySelector('.r3-f4'),
        h8: [...vista.querySelectorAll('.r3-h8')], h4: [...vista.querySelectorAll('.r3-h4')],
        p8: [...vista.querySelectorAll('.r3-p8')], p4: [...vista.querySelectorAll('.r3-p4')],
        v8: [...vista.querySelectorAll('.r3-v8')], v4: [...vista.querySelectorAll('.r3-v4')],
        cabs: [...vista.querySelectorAll('.r3-cab')], legs: [...vista.querySelectorAll('.r3-leg li')], rots, xt: vista.querySelector('.r3-xt'),
        gls: [...vista.querySelectorAll('.r3-gl')], ys: [...vista.querySelectorAll('.r3-y span')],
      };
    },

    final() {},

    animar({ gsap, refs }) {
      const R = refs;
      const tl = gsap.timeline({ paused: true });
      gsap.set([...R.cabs, ...R.legs, R.xt, ...R.rots, R.azarRot, ...R.vals, ...R.v8, ...R.v4, ...R.ys], { opacity: 0 });
      gsap.set([...R.gls, R.azar], { opacity: 0 });
      gsap.set(R.barras, { scaleY: 0, transformOrigin: '50% 100%' });
      gsap.set([R.f8, R.f4], { scaleY: 0, opacity: 0, transformOrigin: '50% 100%' });
      gsap.set([...R.h8, ...R.h4], { scaleY: 0 });
      gsap.set([...R.p8, ...R.p4], { scale: 0, opacity: 0 });
      R.h8.forEach((h, i) => { h.style.transformOrigin = site.fatos.bands[i].d8 >= 0 ? '50% 100%' : '50% 0%'; });
      R.h4.forEach((h) => { h.style.transformOrigin = '50% 100%'; });
      R.accs.forEach((a) => { a.textContent = site.fmt(0, 1); });
      tl.to([R.cabs[0], ...R.ys.slice(0, 4), ...R.gls.slice(0, 4)], { opacity: 1, duration: 0.5 }, 0);
      tl.to([...R.rots, R.xt], { opacity: 1, duration: 0.5, stagger: 0.04 }, 0.2);
      tl.to(R.azar, { opacity: 1, duration: 0.4 }, 0.5);
      tl.to(R.azarRot, { opacity: 1, duration: 0.4 }, 0.7);
      R.barras.forEach((b, i) => {
        const pos = 0.9 + i * 0.28;
        tl.to(b, { scaleY: 1, duration: 0.7, ease: 'power3.out' }, pos);
        tl.to(R.vals[i], { opacity: 1, duration: 0.3 }, pos + 0.4);
        contar(tl, R.accs[i], Math.round(site.fatos.bands[i].acc * 10), pos, 0.7, (v) => site.fmt(v / 10, 1));
      });
      // what quantization takes away
      const tB = 3.2;
      tl.to([R.cabs[1], ...R.legs, ...R.ys.slice(4), ...R.gls.slice(4)], { opacity: 1, duration: 0.5 }, tB);
      tl.to(R.f8, { opacity: 1, scaleY: 1, duration: 0.7, ease: 'power2.out' }, tB + 0.4);
      R.h8.forEach((h, i) => { tl.to(h, { scaleY: 1, duration: 0.45, ease: 'power2.out' }, tB + 0.8 + i * 0.12); });
      tl.to(R.p8, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)', stagger: 0.12 }, tB + 1.0);
      tl.to(R.v8, { opacity: 1, duration: 0.4, stagger: 0.12 }, tB + 1.3);
      const t4 = tB + 2.6;
      tl.to(R.f4, { opacity: 1, scaleY: 1, duration: 0.7, ease: 'power2.out' }, t4);
      R.h4.forEach((h, i) => { tl.to(h, { scaleY: 1, duration: 0.45, ease: 'power2.out' }, t4 + 0.4 + i * 0.12); });
      tl.to(R.p4, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)', stagger: 0.12 }, t4 + 0.6);
      tl.to(R.v4, { opacity: 1, duration: 0.4, stagger: 0.12 }, t4 + 0.9);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
