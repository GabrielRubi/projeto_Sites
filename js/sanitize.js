const SAFE_ID = /^[a-z0-9]+$/;
const HEX_COLOR = /^#[0-9a-f]{6}$/i;
const IMAGE_DATA_URL = /^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/]+=*$/i;
const PROJECT_TEXT_FIELDS = ['name', 'phone', 'wa', 'email', 'addr', 'maps', 'ig', 'fb'];
const SECTION_TEXT_FIELDS = ['title', 'text', 'cta', 'link', 'items', 'incl'];
const STYLE_OPTIONS = { font: Object.keys(FONT_PAIRS), size: Object.keys(FONT_SCALES), btn: ['round', 'square', 'outline'], gap: ['compact', 'normal', 'wide'] };

const isSegment = key => Object.hasOwn(SEG, key);
const toText = value => typeof value == 'string' || typeof value == 'number' ? String(value) : '';
const toId = (value, fallback) => typeof value == 'string' && SAFE_ID.test(value) ? value : fallback();
const toIcon = value => typeof value == 'string' && Object.hasOwn(ICONS, value) ? value : '';
const toImage = value => typeof value == 'string' && IMAGE_DATA_URL.test(value) ? value : '';

function safeUrl(value) {
    const url = toText(value).trim(), compact = url.replace(/[\u0000- ]/g, '');
    if (!compact) return '';
    if (compact.startsWith('#') || /^(https?|mailto|tel):/i.test(compact)) return url;
    if (/^[a-z][a-z0-9+.-]*:/i.test(compact)) return '';
    return 'https://' + url.replace(/^\/+/, '');
}

function sanitizeSection(section) {
    section.id = toId(section.id, u);
    for (const field of SECTION_TEXT_FIELDS) if (field in section) section[field] = toText(section[field]);
    if ('imgs' in section) section.imgs = Array.isArray(section.imgs) ? section.imgs.filter(toImage) : [];
    if ('icons' in section) section.icons = Array.isArray(section.icons) ? section.icons.map(toIcon) : [];
    return section;
}

function sanitizeProject(project) {
    const segment = SEG[project.seg];
    project.id = toId(project.id, () => 'p' + Date.now() + u());
    for (const field of PROJECT_TEXT_FIELDS) project[field] = toText(project[field]);
    for (const [field, fallback] of [['c1', segment.c1], ['c2', segment.c2]]) if (!HEX_COLOR.test(project[field])) project[field] = fallback;
    const defaults = { font: segment.f, size: 'medium', btn: 'round', gap: 'normal' };
    project.icon = toIcon(project.icon) || segment.i;
    for (const [field, allowed] of Object.entries(STYLE_OPTIONS)) if (!allowed.includes(project[field])) project[field] = defaults[field];
    project.tpl = project.tpl == 1 ? 1 : 0;
    project.logo = toImage(project.logo);
    project.banner = toImage(project.banner);
    project.sections = project.sections.filter(section => section && Object.hasOwn(TY, section.type)).map(sanitizeSection);
    return project;
}
