'use strict';

const translations = {
    en: {
        language: 'Language',
        navigation: 'Navigation',
        currentFolder: 'Current folder',
        root: 'Root',
        rootButton: '⌂ Root',
        rootHint: 'Go to the root folder',
        upButton: '↑ Up',
        upHint: 'Go to the parent folder',
        backButton: '← Back',
        backHint: 'Go to the previous folder',
        refreshButton: '↻ Refresh',
        refreshHint: 'Reload the current folder',
        theme: '◐ Theme',
        themeHint: 'Switch between light and dark themes',
        search: 'Search',
        searchHint: 'Name in current folder…',
        type: 'Type',
        all: 'All',
        images: 'Images',
        videos: 'Videos',
        sort: 'Sort',
        perPage: 'Per page',
        folders: 'Folders',
        files: 'Files',
        folderPrev: 'Previous folder page',
        folderNext: 'Next folder page',
        filePrev: 'Previous file page',
        fileNext: 'Next file page',
        preview: 'Preview',
        selectMedia: 'Select an image or video.',
        noSelection: 'No file selected',
        mediaError: 'This file or codec could not be displayed.',
        empty: 'No results.',
        prevButton: '‹ Prev',
        prevHint: 'Previous file',
        nextButton: 'Next ›',
        nextHint: 'Next file',
        largeButton: '⛶ Large',
        largeHint: 'Open large view',
        largeView: 'Large media view',
        slides: '▷ Slides',
        startSlides: 'Start slideshow',
        stop: 'Ⅱ Stop',
        stopSlides: 'Stop slideshow',
        info: 'ⓘ Info',
        infoHint: 'Show size and modification date',
        original: 'Original',
        close: '× Close',
        loading: 'Loading folder…',
        inaccessible: 'Folder unavailable.',
        loadError: 'Could not load the folder.',
        oneFolder: '{n} folder',
        folderCount: '{n} folders',
        oneFile: '{n} file',
        fileCount: '{n} files',
        cached: 'browser cache',
        scope: 'current folder only',
        detailsLoading: 'Loading file details…',
        detailsError: 'File details unavailable.',
    },
    nl: {
        language: 'Taal',
        navigation: 'Navigatie',
        currentFolder: 'Huidige map',
        root: 'Hoofdmap',
        rootButton: '⌂ Hoofdmap',
        rootHint: 'Ga naar de hoofdmap',
        upButton: '↑ Omhoog',
        upHint: 'Ga naar de bovenliggende map',
        backButton: '← Terug',
        backHint: 'Ga naar de vorige map',
        refreshButton: '↻ Ververs',
        refreshHint: 'Lees de huidige map opnieuw in',
        theme: '◐ Thema',
        themeHint: 'Wissel tussen licht en donker',
        search: 'Zoeken',
        searchHint: 'Naam in huidige map…',
        type: 'Type',
        all: 'Alles',
        images: 'Afbeeldingen',
        videos: 'Video’s',
        sort: 'Volgorde',
        perPage: 'Per pagina',
        folders: 'Mappen',
        files: 'Bestanden',
        folderPrev: 'Vorige mappenpagina',
        folderNext: 'Volgende mappenpagina',
        filePrev: 'Vorige bestandenpagina',
        fileNext: 'Volgende bestandenpagina',
        preview: 'Voorbeeld',
        selectMedia: 'Selecteer een afbeelding of video.',
        noSelection: 'Geen bestand geselecteerd',
        mediaError: 'Kan dit bestand of deze codec niet weergeven.',
        empty: 'Geen resultaten.',
        prevButton: '‹ Vorige',
        prevHint: 'Vorig bestand',
        nextButton: 'Volgende ›',
        nextHint: 'Volgend bestand',
        largeButton: '⛶ Groot',
        largeHint: 'Open de grote weergave',
        largeView: 'Grote mediaweergave',
        slides: '▷ Dia’s',
        startSlides: 'Start diavoorstelling',
        stop: 'Ⅱ Stop',
        stopSlides: 'Stop diavoorstelling',
        info: 'ⓘ Info',
        infoHint: 'Toon grootte en wijzigingsdatum',
        original: 'Origineel',
        close: '× Sluiten',
        loading: 'Map laden…',
        inaccessible: 'Map niet toegankelijk.',
        loadError: 'Kan de map niet laden.',
        oneFolder: '{n} map',
        folderCount: '{n} mappen',
        oneFile: '{n} bestand',
        fileCount: '{n} bestanden',
        cached: 'browsercache',
        scope: 'alleen huidige map',
        detailsLoading: 'Bestandsdetails laden…',
        detailsError: 'Bestandsdetails niet beschikbaar.',
    },
    es: {
        language: 'Idioma',
        navigation: 'Navegación',
        currentFolder: 'Carpeta actual',
        root: 'Raíz',
        rootButton: '⌂ Raíz',
        rootHint: 'Ir a la carpeta raíz',
        upButton: '↑ Subir',
        upHint: 'Ir a la carpeta superior',
        backButton: '← Atrás',
        backHint: 'Ir a la carpeta anterior',
        refreshButton: '↻ Actualizar',
        refreshHint: 'Volver a cargar la carpeta actual',
        theme: '◐ Tema',
        themeHint: 'Cambiar entre tema claro y oscuro',
        search: 'Buscar',
        searchHint: 'Nombre en la carpeta actual…',
        type: 'Tipo',
        all: 'Todos',
        images: 'Imágenes',
        videos: 'Vídeos',
        sort: 'Orden',
        perPage: 'Por página',
        folders: 'Carpetas',
        files: 'Archivos',
        folderPrev: 'Página anterior de carpetas',
        folderNext: 'Página siguiente de carpetas',
        filePrev: 'Página anterior de archivos',
        fileNext: 'Página siguiente de archivos',
        preview: 'Vista previa',
        selectMedia: 'Selecciona una imagen o un vídeo.',
        noSelection: 'Ningún archivo seleccionado',
        mediaError: 'No se pudo mostrar este archivo o códec.',
        empty: 'Sin resultados.',
        prevButton: '‹ Anterior',
        prevHint: 'Archivo anterior',
        nextButton: 'Siguiente ›',
        nextHint: 'Archivo siguiente',
        largeButton: '⛶ Ampliar',
        largeHint: 'Abrir la vista ampliada',
        largeView: 'Vista multimedia ampliada',
        slides: '▷ Diapositivas',
        startSlides: 'Iniciar la presentación',
        stop: 'Ⅱ Detener',
        stopSlides: 'Detener la presentación',
        info: 'ⓘ Info',
        infoHint: 'Mostrar el tamaño y la fecha de modificación',
        original: 'Original',
        close: '× Cerrar',
        loading: 'Cargando carpeta…',
        inaccessible: 'Carpeta no disponible.',
        loadError: 'No se pudo cargar la carpeta.',
        oneFolder: '{n} carpeta',
        folderCount: '{n} carpetas',
        oneFile: '{n} archivo',
        fileCount: '{n} archivos',
        cached: 'caché del navegador',
        scope: 'solo la carpeta actual',
        detailsLoading: 'Cargando detalles del archivo…',
        detailsError: 'Detalles del archivo no disponibles.',
    },
    de: {
        language: 'Sprache',
        navigation: 'Navigation',
        currentFolder: 'Aktueller Ordner',
        root: 'Hauptordner',
        rootButton: '⌂ Hauptordner',
        rootHint: 'Zum Hauptordner wechseln',
        upButton: '↑ Hoch',
        upHint: 'Zum übergeordneten Ordner wechseln',
        backButton: '← Zurück',
        backHint: 'Zum vorherigen Ordner wechseln',
        refreshButton: '↻ Neu laden',
        refreshHint: 'Aktuellen Ordner neu laden',
        theme: '◐ Design',
        themeHint: 'Zwischen hellem und dunklem Design wechseln',
        search: 'Suchen',
        searchHint: 'Name im aktuellen Ordner…',
        type: 'Typ',
        all: 'Alle',
        images: 'Bilder',
        videos: 'Videos',
        sort: 'Sortierung',
        perPage: 'Pro Seite',
        folders: 'Ordner',
        files: 'Dateien',
        folderPrev: 'Vorherige Ordnerseite',
        folderNext: 'Nächste Ordnerseite',
        filePrev: 'Vorherige Dateiseite',
        fileNext: 'Nächste Dateiseite',
        preview: 'Vorschau',
        selectMedia: 'Wähle ein Bild oder Video aus.',
        noSelection: 'Keine Datei ausgewählt',
        mediaError: 'Diese Datei oder dieser Codec kann nicht angezeigt werden.',
        empty: 'Keine Ergebnisse.',
        prevButton: '‹ Zurück',
        prevHint: 'Vorherige Datei',
        nextButton: 'Weiter ›',
        nextHint: 'Nächste Datei',
        largeButton: '⛶ Groß',
        largeHint: 'Großansicht öffnen',
        largeView: 'Mediengroßansicht',
        slides: '▷ Diashow',
        startSlides: 'Diashow starten',
        stop: 'Ⅱ Stopp',
        stopSlides: 'Diashow stoppen',
        info: 'ⓘ Info',
        infoHint: 'Dateigröße und Änderungsdatum anzeigen',
        original: 'Original',
        close: '× Schließen',
        loading: 'Ordner wird geladen…',
        inaccessible: 'Ordner nicht verfügbar.',
        loadError: 'Der Ordner konnte nicht geladen werden.',
        oneFolder: '{n} Ordner',
        folderCount: '{n} Ordner',
        oneFile: '{n} Datei',
        fileCount: '{n} Dateien',
        cached: 'Browsercache',
        scope: 'nur aktueller Ordner',
        detailsLoading: 'Dateidetails werden geladen…',
        detailsError: 'Dateidetails nicht verfügbar.',
    },
    fr: {
        language: 'Langue',
        navigation: 'Navigation',
        currentFolder: 'Dossier actuel',
        root: 'Racine',
        rootButton: '⌂ Racine',
        rootHint: 'Accéder au dossier racine',
        upButton: '↑ Remonter',
        upHint: 'Accéder au dossier parent',
        backButton: '← Retour',
        backHint: 'Accéder au dossier précédent',
        refreshButton: '↻ Actualiser',
        refreshHint: 'Recharger le dossier actuel',
        theme: '◐ Thème',
        themeHint: 'Passer du thème clair au thème sombre',
        search: 'Rechercher',
        searchHint: 'Nom dans le dossier actuel…',
        type: 'Type',
        all: 'Tous',
        images: 'Images',
        videos: 'Vidéos',
        sort: 'Tri',
        perPage: 'Par page',
        folders: 'Dossiers',
        files: 'Fichiers',
        folderPrev: 'Page précédente de dossiers',
        folderNext: 'Page suivante de dossiers',
        filePrev: 'Page précédente de fichiers',
        fileNext: 'Page suivante de fichiers',
        preview: 'Aperçu',
        selectMedia: 'Sélectionnez une image ou une vidéo.',
        noSelection: 'Aucun fichier sélectionné',
        mediaError: 'Impossible d’afficher ce fichier ou ce codec.',
        empty: 'Aucun résultat.',
        prevButton: '‹ Préc.',
        prevHint: 'Fichier précédent',
        nextButton: 'Suiv. ›',
        nextHint: 'Fichier suivant',
        largeButton: '⛶ Agrandir',
        largeHint: 'Ouvrir la vue agrandie',
        largeView: 'Vue agrandie du média',
        slides: '▷ Diaporama',
        startSlides: 'Lancer le diaporama',
        stop: 'Ⅱ Arrêter',
        stopSlides: 'Arrêter le diaporama',
        info: 'ⓘ Infos',
        infoHint: 'Afficher la taille et la date de modification',
        original: 'Original',
        close: '× Fermer',
        loading: 'Chargement du dossier…',
        inaccessible: 'Dossier indisponible.',
        loadError: 'Impossible de charger le dossier.',
        oneFolder: '{n} dossier',
        folderCount: '{n} dossiers',
        oneFile: '{n} fichier',
        fileCount: '{n} fichiers',
        cached: 'cache du navigateur',
        scope: 'dossier actuel uniquement',
        detailsLoading: 'Chargement des informations du fichier…',
        detailsError: 'Informations du fichier indisponibles.',
    },
    'zh-CN': {
        language: '语言',
        navigation: '导航',
        currentFolder: '当前文件夹',
        root: '根目录',
        rootButton: '⌂ 根目录',
        rootHint: '前往根目录',
        upButton: '↑ 上一级',
        upHint: '前往上一级文件夹',
        backButton: '← 返回',
        backHint: '返回上一个文件夹',
        refreshButton: '↻ 刷新',
        refreshHint: '重新加载当前文件夹',
        theme: '◐ 主题',
        themeHint: '切换浅色和深色主题',
        search: '搜索',
        searchHint: '搜索当前文件夹中的名称…',
        type: '类型',
        all: '全部',
        images: '图片',
        videos: '视频',
        sort: '排序',
        perPage: '每页',
        folders: '文件夹',
        files: '文件',
        folderPrev: '上一页文件夹',
        folderNext: '下一页文件夹',
        filePrev: '上一页文件',
        fileNext: '下一页文件',
        preview: '预览',
        selectMedia: '请选择图片或视频。',
        noSelection: '未选择文件',
        mediaError: '无法显示此文件或使用此编解码器。',
        empty: '没有结果。',
        prevButton: '‹ 上一个',
        prevHint: '上一个文件',
        nextButton: '下一个 ›',
        nextHint: '下一个文件',
        largeButton: '⛶ 放大',
        largeHint: '打开放大视图',
        largeView: '媒体放大视图',
        slides: '▷ 幻灯片',
        startSlides: '开始播放幻灯片',
        stop: 'Ⅱ 停止',
        stopSlides: '停止播放幻灯片',
        info: 'ⓘ 详情',
        infoHint: '显示文件大小和修改时间',
        original: '原文件',
        close: '× 关闭',
        loading: '正在加载文件夹…',
        inaccessible: '文件夹不可用。',
        loadError: '无法加载文件夹。',
        oneFolder: '{n} 个文件夹',
        folderCount: '{n} 个文件夹',
        oneFile: '{n} 个文件',
        fileCount: '{n} 个文件',
        cached: '浏览器缓存',
        scope: '仅当前文件夹',
        detailsLoading: '正在加载文件详情…',
        detailsError: '无法获取文件详情。',
    },
};

const $ = id => document.getElementById(id);
const languageKey = 'mv-lite-language';
const collator = new Intl.Collator('nl', { numeric: true, sensitivity: 'base' });
const images = new Set(['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif', 'apng', 'bmp', 'ico']);
const cache = new Map();
const cacheLifetime = 60_000;

let language = 'en';
let numberFormat;
let sizeFormat;
let dateFormat;
let pluralRules;
let current = '';
let data = { folders: [], files: [] };
let filtered = [];
let folders = [];
let page = 0;
let folderPage = 0;
let selected = null;
let pending = null;
let detailsPending = null;
let details = null;
let folderStatus = 'loading';
let fromCache = false;
let timer = null;
let filterTimer;
let initialized = false;
let cacheCount = 0;
const history = [];

function t(key) {
    return translations[language][key];
}

function countText(count, singular, plural) {
    const key = pluralRules.select(count) === 'one' ? singular : plural;
    return t(key).replace('{n}', numberFormat.format(count));
}

function loadPreference(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function savePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Preferences still apply for the current page when storage is disabled.
    }
}

function setLanguage(next) {
    language = Object.hasOwn(translations, next) ? next : 'en';
    document.documentElement.lang = language;
    $('language').value = language;
    numberFormat = new Intl.NumberFormat(language);
    sizeFormat = new Intl.NumberFormat(language, { maximumFractionDigits: 1 });
    dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short' });
    pluralRules = new Intl.PluralRules(language);

    for (const element of document.querySelectorAll('[data-i18n]')) {
        element.textContent = t(element.dataset.i18n);
    }
    const attributes = {
        'data-i18n-title': 'title',
        'data-i18n-label': 'aria-label',
        'data-i18n-placeholder': 'placeholder',
    };
    for (const [source, target] of Object.entries(attributes)) {
        for (const element of document.querySelectorAll(`[${source}]`)) {
            element.setAttribute(target, t(element.getAttribute(source)));
        }
    }

    renderStatus();
    renderDetails();
    renderListSummary();
    updateControls();
    renderSlideControls();
}

function ext(name) {
    return name.split('.').pop().toLowerCase();
}

function isImage(name) {
    return images.has(ext(name));
}

function join(parent, name) {
    return parent ? `${parent}/${name}` : name;
}

function url(script, path) {
    const endpoint = new URL(script, document.baseURI);
    endpoint.searchParams.set('path', path);
    return endpoint;
}

function evictFromCache(path) {
    const entry = cache.get(path);
    if (!entry) return;
    cacheCount -= entry.count;
    cache.delete(path);
}

function remember(path, value) {
    const count = value.folders.length + value.files.length;
    evictFromCache(path);
    if (count > 50_000) return;

    cache.set(path, { value, count, time: Date.now() });
    cacheCount += count;
    while (cache.size > 12 || cacheCount > 50_000) {
        evictFromCache(cache.keys().next().value);
    }
}

function cached(path) {
    const entry = cache.get(path);
    if (!entry) return null;
    if (Date.now() - entry.time > cacheLifetime) {
        evictFromCache(path);
        return null;
    }
    cache.delete(path);
    cache.set(path, entry);
    return entry.value;
}

function clearMedia(container) {
    for (const video of container.querySelectorAll('video')) {
        video.pause();
        video.removeAttribute('src');
        video.load();
    }
    for (const image of container.querySelectorAll('img')) {
        image.removeAttribute('src');
    }
    container.replaceChildren();
}

function message(container, key, className = '') {
    const paragraph = document.createElement('p');
    paragraph.className = className;
    paragraph.dataset.i18n = key;
    paragraph.textContent = t(key);
    container.append(paragraph);
}

function renderSlideControls() {
    const playing = timer !== null;
    for (const id of ['play', 'dplay']) {
        $(id).textContent = t(playing ? 'stop' : 'slides');
        $(id).title = t(playing ? 'stopSlides' : 'startSlides');
    }
}

function stopSlide() {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    renderSlideControls();
}

function scheduleSlide() {
    if (timer !== null) clearTimeout(timer);
    timer = setTimeout(() => {
        if ($('viewer').open && selected && isImage(selected)) {
            const index = filtered.indexOf(selected);
            const next = filtered.find((name, i) => i > index && isImage(name))
                ?? filtered.find(isImage);
            if (next && next !== selected) {
                choose(next);
                scheduleSlide();
                return;
            }
        }
        stopSlide();
    }, 4000);
    renderSlideControls();
}

function toggleSlide() {
    if (timer !== null) {
        stopSlide();
        return;
    }
    if (!selected || !isImage(selected)) return;
    openViewer();
    scheduleSlide();
}

function renderMedia(container, name) {
    clearMedia(container);
    if (!name) {
        message(container, 'selectMedia');
        return;
    }

    const media = document.createElement(isImage(name) ? 'img' : 'video');
    if (media.tagName === 'IMG') {
        media.alt = name;
        media.decoding = 'async';
    } else {
        media.controls = true;
        media.preload = 'metadata';
        media.playsInline = true;
    }
    media.addEventListener('error', () => {
        if (media.parentNode === container) message(container, 'mediaError');
    }, { once: true });
    media.src = url('media.php', join(current, name));
    container.append(media);
}

function updateControls() {
    const index = filtered.indexOf(selected);
    $('position').textContent = index < 0 ? '' : formatPosition(index + 1, filtered.length);
    for (const id of ['prev', 'dprev']) $(id).disabled = index <= 0;
    for (const id of ['next', 'dnext']) $(id).disabled = index < 0 || index >= filtered.length - 1;
    for (const id of ['full', 'info']) $(id).disabled = !selected;
    for (const id of ['play', 'dplay']) $(id).disabled = !selected || !isImage(selected);

    $('filename').textContent = selected ?? t('noSelection');
    $('filename').title = selected ?? '';
    $('dialogname').textContent = selected ?? '';

    const original = $('original');
    original.setAttribute('aria-disabled', String(!selected));
    if (selected) original.href = url('media.php', join(current, selected));
    else original.removeAttribute('href');
}

function clearDetails() {
    detailsPending?.abort();
    details = null;
    renderDetails();
}

function clearSelection() {
    stopSlide();
    clearDetails();
    selected = null;
    if ($('viewer').open) $('viewer').close();
    clearMedia($('large'));
    renderMedia($('preview'), null);
    updateControls();
}

function choose(name) {
    const index = filtered.indexOf(name);
    if (index < 0) return;
    clearDetails();
    if (!isImage(name)) stopSlide();
    selected = name;
    page = Math.floor(index / limit());
    renderFiles();
    renderMedia($('viewer').open ? $('large') : $('preview'), name);
    updateControls();
}

function step(offset) {
    const next = filtered[filtered.indexOf(selected) + offset];
    if (next) {
        stopSlide();
        choose(next);
    }
}

function openViewer() {
    if (!selected || $('viewer').open) return;
    clearMedia($('preview'));
    $('viewer').showModal();
    renderMedia($('large'), selected);
}

function limit() {
    return Number($('limit').value) || 100;
}

function entry(name, folder) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'entry';
    button.dataset.name = name;
    button.title = name;

    const symbol = document.createElement('span');
    symbol.className = 'symbol';
    symbol.textContent = folder ? '▸' : isImage(name) ? '▧' : '▷';
    symbol.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.className = 'name';
    label.textContent = name;
    button.append(symbol, label);

    if (!folder) {
        const kind = document.createElement('span');
        kind.className = 'kind';
        kind.textContent = ext(name);
        button.append(kind);
        if (name === selected) button.classList.add('selected');
    }
    return button;
}

function pageCount(list) {
    return Math.max(1, Math.ceil(list.length / limit()));
}

function formatPosition(index, total) {
    return `${numberFormat.format(index)} / ${numberFormat.format(total)}`;
}

function renderPage(list, index, containerId, prevId, nextId, folder) {
    const size = limit();
    const pages = pageCount(list);
    index = Math.min(Math.max(0, index), pages - 1);
    const container = $(containerId);
    const fragment = document.createDocumentFragment();

    for (const name of list.slice(index * size, (index + 1) * size)) {
        fragment.append(entry(name, folder));
    }
    container.replaceChildren(fragment);
    if (!list.length) message(container, 'empty', 'empty');
    $(prevId).disabled = index === 0;
    $(nextId).disabled = index + 1 >= pages;
    return index;
}

function renderListSummary() {
    $('page').textContent = formatPosition(page + 1, pageCount(filtered));
    $('fpage').textContent = formatPosition(folderPage + 1, pageCount(folders));
    $('filecount').textContent = numberFormat.format(filtered.length);
    $('foldercount').textContent = numberFormat.format(folders.length);
}

function renderFiles() {
    page = renderPage(filtered, page, 'file-list', 'pp', 'pn', false);
    renderListSummary();
}

function renderFolders() {
    folderPage = renderPage(folders, folderPage, 'folder-list', 'fp', 'fn', true);
    renderListSummary();
}

function filter() {
    const query = $('search').value.toLowerCase();
    const type = $('type').value;
    const matches = name => name.toLowerCase().includes(query);

    folders = data.folders.filter(matches);
    filtered = data.files.filter(name => matches(name)
        && (type === 'all' || (type === 'image') === isImage(name)));
    if ($('sort').value === 'desc') {
        folders.reverse();
        filtered.reverse();
    }

    const index = filtered.indexOf(selected);
    if (selected && index < 0) clearSelection();
    page = index < 0 ? 0 : Math.floor(index / limit());
    folderPage = 0;
    renderFolders();
    renderFiles();
    updateControls();
}

function createCrumb(name, path) {
    const button = document.createElement('button');
    button.textContent = name;
    button.dataset.path = path;
    return button;
}

function renderCrumbs() {
    const container = $('crumb');
    const root = createCrumb(t('root'), '');
    root.dataset.i18n = 'root';
    container.replaceChildren(root);

    let path = '';
    for (const part of current.split('/').filter(Boolean)) {
        const slash = document.createElement('span');
        slash.textContent = '/';
        path = join(path, part);
        container.append(slash, createCrumb(part, path));
    }
    container.scrollLeft = container.scrollWidth;
    $('up').disabled = !current;
    $('back').disabled = !history.length;
}

function renderStatus() {
    if (folderStatus !== 'ready') {
        $('status').textContent = t(folderStatus);
        return;
    }

    const parts = [
        countText(data.folders.length, 'oneFolder', 'folderCount'),
        countText(data.files.length, 'oneFile', 'fileCount'),
    ];
    if (fromCache) parts.push(t('cached'));
    $('status').textContent = parts.join(' · ');
}

async function load(path = '', force = false, back = false) {
    pending?.abort();
    const controller = new AbortController();
    pending = controller;
    folderStatus = 'loading';
    renderStatus();

    try {
        let value = force ? null : cached(path);
        const hit = Boolean(value);
        if (!value) {
            const response = await fetch(url('ajax/browser.php', path), {
                signal: controller.signal,
                cache: 'no-store',
            });
            if (controller.signal.aborted) return;
            if (!response.ok) {
                folderStatus = response.status === 404 ? 'inaccessible' : 'loadError';
                renderStatus();
                return;
            }
            const body = await response.json();
            if (controller.signal.aborted) return;
            value = {
                folders: body.folders.sort(collator.compare),
                files: body.files.sort(collator.compare),
            };
            remember(path, value);
        }

        if (initialized && path !== current) {
            if (back) history.pop();
            else {
                history.push(current);
                if (history.length > 100) history.shift();
            }
        }
        current = path;
        data = value;
        initialized = true;
        clearSelection();
        $('search').value = '';
        filter();
        renderCrumbs();
        fromCache = hit;
        folderStatus = 'ready';
        renderStatus();
    } catch {
        if (controller.signal.aborted) return;
        folderStatus = 'loadError';
        renderStatus();
    } finally {
        if (pending === controller) pending = null;
    }
}

function renderDetails() {
    if (details === null) {
        $('details').textContent = '';
        return;
    }
    if (typeof details === 'string') {
        $('details').textContent = t(details);
        return;
    }

    const units = ['B', 'KiB', 'MiB', 'GiB', 'TiB'];
    let size = details.size;
    let unit = 0;
    while (size >= 1024 && unit < units.length - 1) {
        size /= 1024;
        unit++;
    }
    const date = new Date(details.modified * 1000);
    $('details').textContent = `${sizeFormat.format(size)} ${units[unit]} · ${dateFormat.format(date)}`;
}

async function loadDetails() {
    if (!selected) return;
    detailsPending?.abort();
    const controller = new AbortController();
    detailsPending = controller;
    details = 'detailsLoading';
    renderDetails();

    try {
        const response = await fetch(url('ajax/details.php', join(current, selected)), {
            signal: controller.signal,
            cache: 'no-store',
        });
        if (!response.ok) throw new Error('File details request failed');
        const result = await response.json();
        if (controller.signal.aborted) return;
        details = result;
        renderDetails();
    } catch {
        if (controller.signal.aborted) return;
        details = 'detailsError';
        renderDetails();
    } finally {
        if (detailsPending === controller) detailsPending = null;
    }
}

$('viewer').addEventListener('close', () => {
    stopSlide();
    clearMedia($('large'));
    if (!$('viewer').open) renderMedia($('preview'), selected);
});
$('folder-list').addEventListener('click', event => {
    const button = event.target.closest('button[data-name]');
    if (button) load(join(current, button.dataset.name));
});
$('file-list').addEventListener('click', event => {
    const button = event.target.closest('button[data-name]');
    if (button) choose(button.dataset.name);
});
$('crumb').addEventListener('click', event => {
    const button = event.target.closest('button[data-path]');
    if (button) load(button.dataset.path);
});
$('root').onclick = () => load('');
$('up').onclick = () => load(current.split('/').slice(0, -1).join('/'));
$('back').onclick = () => {
    if (history.length) load(history.at(-1), false, true);
};
$('refresh').onclick = () => load(current, true);
$('search').oninput = () => {
    clearTimeout(filterTimer);
    filterTimer = setTimeout(filter, 100);
};
for (const id of ['type', 'sort', 'limit']) $(id).onchange = filter;
for (const [id, delta] of [['fp', -1], ['fn', 1]]) {
    $(id).onclick = () => {
        folderPage += delta;
        renderFolders();
        $('folder-list').scrollTop = 0;
    };
}
for (const [id, delta] of [['pp', -1], ['pn', 1]]) {
    $(id).onclick = () => {
        page += delta;
        renderFiles();
        $('file-list').scrollTop = 0;
    };
}
for (const id of ['prev', 'dprev']) $(id).onclick = () => step(-1);
for (const id of ['next', 'dnext']) $(id).onclick = () => step(1);
$('full').onclick = openViewer;
$('close').onclick = () => $('viewer').close();
$('play').onclick = $('dplay').onclick = toggleSlide;
$('info').onclick = loadDetails;
$('theme').onclick = () => {
    const dark = document.documentElement.classList.toggle('dark');
    savePreference('mv-lite-theme', dark ? 'dark' : 'light');
};
$('language').onchange = event => {
    setLanguage(event.target.value);
    savePreference(languageKey, language);
};
document.addEventListener('keydown', event => {
    if (['INPUT', 'SELECT', 'TEXTAREA', 'VIDEO'].includes(event.target.tagName)
        || event.altKey || event.ctrlKey || event.metaKey || !selected) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
    }
});

document.documentElement.classList.toggle('dark', loadPreference('mv-lite-theme') === 'dark');
setLanguage(loadPreference(languageKey));
renderCrumbs();
load();
