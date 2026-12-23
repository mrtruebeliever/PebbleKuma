// Settings-page translations + Clay config builder. Language index matches the
// watch side (src/c/i18n.h): 0 = English, 1 = Nederlands, 2 = Français,
// 3 = Deutsch, 4 = Español. 255 = follow the watch's own locale.
var LANGS = ['en', 'nl', 'fr', 'de', 'es'];
var LANG_AUTO = 255;

var L = {
  nl: {
    bg_label: 'Achtergrond', bg_light: 'Licht', bg_dark: 'Donker', bg_watch: 'Volg het horloge',
    bg_desc: 'Volg het horloge: licht of donker zoals de Dark Mode van het horloge zelf (Settings > Themes op het horloge). Kan vanaf PebbleOS 4.47; op een ouder horloge blijft de achtergrond licht.',
    base_url: 'Basis-URL',
    status_pages: "Status-pagina's (komma-gescheiden slugs)",
    default_page: 'Standaardpagina (slug)',
    display: 'Weergave',
    language: 'Taal',
    sort_by: 'Sorteren op',
    sort_page: 'Pagina-volgorde',
    sort_name: 'Naam',
    sort_status: 'Status (problemen eerst)',
    save: 'Opslaan'
  },
  en: {
    bg_label: 'Background', bg_light: 'Light', bg_dark: 'Dark', bg_watch: 'Follow the watch',
    bg_desc: 'Follow the watch: light or dark as its own Dark Mode (Settings > Themes on the watch). Needs PebbleOS 4.47; on an older watch the background stays light.',
    base_url: 'Base URL',
    status_pages: 'Status pages (comma-separated slugs)',
    default_page: 'Default page (slug)',
    display: 'Display',
    language: 'Language',
    sort_by: 'Sort by',
    sort_page: 'Page order',
    sort_name: 'Name',
    sort_status: 'Status (problems first)',
    save: 'Save'
  },
  de: {
    bg_label: 'Hintergrund', bg_light: 'Hell', bg_dark: 'Dunkel', bg_watch: 'Wie die Uhr',
    bg_desc: 'Wie die Uhr: hell oder dunkel nach ihrem eigenen Dark Mode (Settings > Themes auf der Uhr). Braucht PebbleOS 4.47; auf einer älteren Uhr bleibt der Hintergrund hell.',
    base_url: 'Basis-URL',
    status_pages: 'Statusseiten (kommagetrennte Slugs)',
    default_page: 'Standardseite (Slug)',
    display: 'Anzeige',
    language: 'Sprache',
    sort_by: 'Sortieren nach',
    sort_page: 'Seitenreihenfolge',
    sort_name: 'Name',
    sort_status: 'Status (Probleme zuerst)',
    save: 'Speichern'
  },
  fr: {
    bg_label: 'Arrière-plan', bg_light: 'Clair', bg_dark: 'Sombre', bg_watch: 'Suivre la montre',
    bg_desc: 'Suivre la montre : clair ou sombre selon son propre Dark Mode (Settings > Themes sur la montre). Demande PebbleOS 4.47 ; sur une montre plus ancienne, le fond reste clair.',
    base_url: 'URL de base',
    status_pages: 'Pages de statut (slugs séparés par des virgules)',
    default_page: 'Page par défaut (slug)',
    display: 'Affichage',
    language: 'Langue',
    sort_by: 'Trier par',
    sort_page: 'Ordre des pages',
    sort_name: 'Nom',
    sort_status: "Statut (problèmes d'abord)",
    save: 'Enregistrer'
  },
  es: {
    bg_label: 'Fondo', bg_light: 'Claro', bg_dark: 'Oscuro', bg_watch: 'Seguir el reloj',
    bg_desc: 'Seguir el reloj: claro u oscuro según su propio Dark Mode (Settings > Themes en el reloj). Requiere PebbleOS 4.47; en un reloj más antiguo, el fondo queda claro.',
    base_url: 'URL base',
    status_pages: 'Páginas de estado (slugs separados por comas)',
    default_page: 'Página por defecto (slug)',
    display: 'Pantalla',
    language: 'Idioma',
    sort_by: 'Ordenar por',
    sort_page: 'Orden de páginas',
    sort_name: 'Nombre',
    sort_status: 'Estado (fallos primero)',
    save: 'Guardar'
  }
};

function buildConfig(langIdx) {
  var s = L[LANGS[langIdx] || 'en'];
  return [
    { type: 'heading', defaultValue: 'PebbleKuma' },
    { type: 'section', items: [
      { type: 'heading', defaultValue: 'Uptime Kuma' },
      { type: 'input', messageKey: 'BASE_URL', label: s.base_url, defaultValue: '',
        attributes: { placeholder: 'https://status.company.com', type: 'url' } },
      { type: 'input', messageKey: 'STATUS_PAGES', label: s.status_pages, defaultValue: '',
        attributes: { placeholder: 'monitoring,public' } },
      { type: 'input', messageKey: 'DEFAULT_PAGE', label: s.default_page, defaultValue: '',
        attributes: { placeholder: 'monitoring' } }
    ] },
    { type: 'section', items: [
      { type: 'heading', defaultValue: s.display },
      { type: 'select', messageKey: 'LANGUAGE', label: s.language, defaultValue: String(langIdx),
        options: [
          { label: 'Automatic (watch language)', value: String(LANG_AUTO) },
          { label: 'English', value: '0' },
          { label: 'Nederlands', value: '1' },
          { label: 'Français', value: '2' },
          { label: 'Deutsch', value: '3' },
          { label: 'Español', value: '4' }
        ] },
      { type: 'select', messageKey: 'BACKGROUND', label: s.bg_label,
        defaultValue: '0',
        options: [
          { label: s.bg_light, value: '0' },
          { label: s.bg_dark, value: '1' },
          { label: s.bg_watch, value: '2' }
        ], description: s.bg_desc },
      { type: 'select', messageKey: 'SORT_BY', label: s.sort_by, defaultValue: '0',
        options: [
          { label: s.sort_page, value: '0' },
          { label: s.sort_name, value: '1' },
          { label: s.sort_status, value: '2' }
        ] }
    ] },
    { type: 'submit', defaultValue: s.save }
  ];
}

module.exports = { LANGS: LANGS, LANG_AUTO: LANG_AUTO, buildConfig: buildConfig };
