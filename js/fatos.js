/* Facts of "CulturaQuant: Quantization and Brazilian Cultural Knowledge in Small Language Models"
   (ENIAC 2026, DOI 10.5753/eniac.2026.31375, pages 1816-1827). Values copied from the paper's text and tables
   (assets/paper/culturaquant.pdf); "src" says where. Nothing here is computed for the page. */
window.FATOS = {
  paper: {
    slug: 'culturaquant',
    title: 'CulturaQuant: Quantization and Brazilian Cultural Knowledge in Small Language Models',
    venue: 'ENIAC 2026',
    doi: '10.5753/eniac.2026.31375',
    url: 'https://doi.org/10.5753/eniac.2026.31375',
    code: 'https://github.com/CristhianKapelinski/culturaquant-artifact',
    page: 'https://culturaquant.github.io/',
    bibtex: String.raw`@inproceedings{kapelinski2026culturaquant,
  author    = {Cristhian Kapelinski and Dionatan Schmidt and Aline Lunkes and Diego Kreutz},
  title     = {CulturaQuant: Quantization and Brazilian Cultural Knowledge in Small Language Models},
  booktitle = {Anais do XXIII Encontro Nacional de Intelig{\^e}ncia Artificial e Computacional},
  year      = {2026},
  pages     = {1816--1827},
  publisher = {SBC},
  address   = {Porto Alegre, RS, Brasil},
  doi       = {10.5753/eniac.2026.31375},
  url       = {https://sol.sbc.org.br/index.php/eniac/article/view/46927}
}`
  },
  authors: [
    { name: 'Cristhian Kapelinski', orcid: '0009-0005-5750-022X', site: 'https://kapelinski.dev' },
    { name: 'Dionatan Schmidt', orcid: '0009-0006-1453-6860' },   // ORCIDs of the two coauthors: the paper's Crossref record
    { name: 'Aline Lunkes', orcid: '0000-0002-1846-4853' },
    { name: 'Diego Kreutz', orcid: '0000-0003-0830-0238', site: 'https://diegokreutz.github.io/' }
  ],
  probe: {                          // src: Section 3, The CulturaQuant Probe
    items: 700, options: 5, chance: 20, bands: 7,
    regions: { N: 105, NE: 166, CO: 113, SE: 179, S: 137 },
    controlFrom: ['Italy', 'Spain', 'Germany', 'the United Kingdom', 'Argentina'],
    example: { who: 'Joelma', answer: 'Pará' },
    rotations: 5
  },
  models: { evaluated: 11, measurable: 6 },   // src: Section 4
  bits: ['FP16', '8-bit', '4-bit'],
  gap: 1.8,                         // src: abstract and Section 5, the gap the design can exclude (pp)
  // src: Table 4, differential erosion (pp) with 95% interval, per measurable model (cult/ctrl are FP16 accuracy, %)
  models6: [
    { name: 'Qwen2.5-1.5B', fam: 'Qwen2.5', cult: 25.0, ctrl: 20.8, e8: -0.2, c8: [-1.1, 0.7], e4: 3.5, c4: [1.4, 5.6] },
    { name: 'Qwen2.5-3B',   fam: 'Qwen2.5', cult: 27.7, ctrl: 22.2, e8: 0.8,  c8: [-1.0, 2.6], e4: 3.1, c4: [0.9, 5.3] },
    { name: 'Qwen2.5-7B',   fam: 'Qwen2.5', cult: 30.6, ctrl: 23.8, e8: 0.2,  c8: [-0.8, 1.2], e4: 3.1, c4: [1.4, 4.8] },
    { name: 'Qwen3-1.7B',   fam: 'Qwen3',   cult: 24.7, ctrl: 29.1, e8: -0.7, c8: [-2.2, 0.7], e4: -3.6, c4: [-5.9, -1.2] },
    { name: 'Qwen3-4B',     fam: 'Qwen3',   cult: 26.9, ctrl: 20.6, e8: 0.6,  c8: [-0.7, 1.7], e4: 0.0, c4: [-1.8, 1.8] },
    { name: 'Phi-3.5-mini', fam: 'Phi-3.5', cult: 24.9, ctrl: 19.9, e8: 0.5,  c8: [-1.1, 2.1], e4: -1.7, c4: [-3.4, 0.1] }
  ],
  pooled: { e8: 0.2, c8: [-0.4, 0.7], e4: 0.7, c4: [-0.1, 1.6] },           // src: Table 4, last row
  checks: {                         // src: Section 5, the three checks of the 8-bit null
    tight: { pairs: 286, maxGap: 2, v: -0.4, c: [-1.3, 0.4] },
    all11: { v: 0.0, c: [-0.3, 0.4] },
    margin: -0.006
  },
  // src: Table 3 (items, FP16 accuracy) and Table 5 (pooled absolute drop over the 6 measurable models, pp)
  bands: [
    { b: '0-1',   cult: 153, ctrl: 372, acc: 21.4, d8: -0.5, d4: 1.5 },
    { b: '2-3',   cult: 150, ctrl: 55,  acc: 20.2, d8: -0.5, d4: 0.0 },
    { b: '4-7',   cult: 146, ctrl: 33,  acc: 26.0, d8: 0.5,  d4: 2.1 },
    { b: '8-15',  cult: 123, ctrl: 13,  acc: 28.0, d8: 0.4,  d4: 3.1 },
    { b: '16-30', cult: 78,  ctrl: 57,  acc: 35.6, d8: -0.2, d4: 1.5 },
    { b: '31-50', cult: 36,  ctrl: 107, acc: 44.0, d8: 1.3,  d4: 5.9 },
    { b: '51-80', cult: 14,  ctrl: 63,  acc: 52.1, d8: -1.0, d4: 3.8 }
  ],
  related: [
    { title: 'Reading Brazil: A Local Cost-versus-Accuracy Benchmark of Open OCR Engines on Brazilian Documents', venue: 'ENIAC 2026',
      paper: 'https://doi.org/10.5753/eniac.2026.31378', page: 'https://reading-brazil.github.io/', code: 'https://github.com/CristhianKapelinski/ocr-ptbr-benchmark' },
    { title: 'RAGtrap: Source Revocation and Indexed Provenance Lookup for Poisoned RAG Corpora', venue: 'SBSeg 2026 (WTICG)',
      paper: 'https://ragtrap.github.io/assets/paper/ragtrap.pdf', page: 'https://ragtrap.github.io/', code: 'https://github.com/CristhianKapelinski/sbseg2026-ragtrap' },
    { title: 'Decomposing Memorization Reduction in Privacy-Preserving Fine-Tuning of SLMs for CSIRTs', venue: 'BRACIS 2026 (LNCS)',
      paper: 'https://doi.org/10.1007/978-3-032-39898-7_43', page: 'https://csirt-slm-memorization.github.io/', code: 'https://github.com/CristhianKapelinski/csirt-slm-memorization' },
    { title: 'Not All 4-bit Quantizers Are Equal: Deployment-Time Mitigation of PII Leakage in Fine-Tuned Small Language Models', venue: 'SBSeg 2026',
      paper: 'https://doi.org/10.5753/sbseg.2026.28064', page: 'https://quantizer-pii-mitigation.github.io/', code: 'https://github.com/CristhianKapelinski/quantizer-pii-mitigation' },
    { title: 'ZeroLINC: Training-Free Local Classification of Security Incident Reports', venue: 'SBSeg 2026 (Tools Track)',
      paper: 'https://zerolinc-br.github.io/assets/paper/zerolinc.pdf', page: 'https://zerolinc-br.github.io/', code: 'https://github.com/CristhianKapelinski/zerolinc' }
  ]
};
