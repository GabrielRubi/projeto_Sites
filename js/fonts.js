const SYSTEM_SERIF = 'Georgia,"Times New Roman",serif';
const SYSTEM_SANS = 'system-ui,"Segoe UI",Roboto,sans-serif';
const SYSTEM_IMPACT = 'Impact,"Arial Narrow",system-ui,sans-serif';
const FONT_PAIRS = {
    editorial: { label: 'Editorial (Fraunces)', heading: 'fraunces', body: 'source-sans-3', fallback: SYSTEM_SERIF },
    classic: { label: 'Clássica (Playfair Display)', heading: 'playfair-display', body: 'lato', fallback: SYSTEM_SERIF },
    athletic: { label: 'Esportiva (Barlow Condensed)', heading: 'barlow-condensed', body: 'barlow', fallback: SYSTEM_SANS, uppercase: true },
    clean: { label: 'Limpa (Manrope)', heading: 'manrope', body: 'inter', fallback: SYSTEM_SANS },
    serif: { label: 'Serifada do sistema', fallback: SYSTEM_SERIF },
    sans: { label: 'Sem serifa do sistema', fallback: SYSTEM_SANS },
    impact: { label: 'Impacto do sistema', fallback: SYSTEM_IMPACT, uppercase: true }
};
const FONT_SCALES = { small: 0.92, medium: 1, large: 1.1 };

const fontFace = (family, weight, asset) => `@font-face{font-family:"sp-${family}";font-weight:${weight};font-display:swap;src:url(${asset(FONT_DATA[family][weight])}) format("woff2")}`;

function fontStyles(key, asset) {
    const pair = FONT_PAIRS[key] || FONT_PAIRS.sans;
    const stack = family => family ? `"sp-${family}",${pair.fallback}` : pair.fallback;
    const faces = pair.heading ? fontFace(pair.heading, 700, asset) + fontFace(pair.body, 400, asset) + fontFace(pair.body, 700, asset) : '';
    return { faces, heading: stack(pair.heading), body: stack(pair.body), uppercase: !!pair.uppercase };
}
