<?php
// Outil temporaire VIP Lift (SEO). Envoyé puis supprimé automatiquement par l'action « 4 - WordPress SEO ».
$CLE = '__CLE__';
if (!isset($_GET['k']) || !hash_equals($CLE, (string) $_GET['k'])) { http_response_code(404); exit; }
@set_time_limit(120);
define('WP_USE_THEMES', false);
require __DIR__ . '/wp-load.php';
header('Content-Type: application/json; charset=utf-8');

$mode = isset($_GET['mode']) ? (string) $_GET['mode'] : 'diag';
$out = ['mode' => $mode, 'date' => gmdate('c')];

function vl_seo_plugin() {
    if (defined('WPSEO_VERSION')) return 'yoast';
    if (defined('RANK_MATH_VERSION')) return 'rankmath';
    if (defined('AIOSEO_VERSION')) return 'aioseo';
    if (defined('SEOPRESS_VERSION')) return 'seopress';
    return 'aucun';
}
function vl_builder($id) {
    if (get_post_meta($id, '_elementor_edit_mode', true) === 'builder') return 'elementor';
    if (get_post_meta($id, '_wpb_vc_js_status', true)) return 'wpbakery';
    $c = get_post_field('post_content', $id);
    if (strpos($c, '[vc_') !== false) return 'wpbakery';
    if (strpos($c, '<!-- wp:') !== false) return 'gutenberg';
    return 'classique';
}
function vl_meta_desc($id, $seo) {
    switch ($seo) {
        case 'yoast': return get_post_meta($id, '_yoast_wpseo_metadesc', true);
        case 'rankmath': return get_post_meta($id, 'rank_math_description', true);
        case 'aioseo': return get_post_meta($id, '_aioseo_description', true);
        case 'seopress': return get_post_meta($id, '_seopress_titles_desc', true);
    }
    return '';
}

$seo = vl_seo_plugin();
$out['seo'] = $seo;
$out['wp'] = get_bloginfo('version');
$out['theme'] = wp_get_theme()->get('Name') . ' / ' . get_template();
$out['plugins'] = array_values((array) get_option('active_plugins', []));
$out['page_for_posts'] = (int) get_option('page_for_posts');
$out['page_on_front'] = (int) get_option('page_on_front');

// Types de contenus publics et leur nombre
$types = get_post_types(['public' => true], 'objects');
foreach ($types as $t) {
    $n = 0;
    foreach ((array) wp_count_posts($t->name) as $s => $v) if (in_array($s, ['publish', 'draft', 'private', 'pending', 'future'], true)) $n += (int) $v;
    $out['types'][$t->name] = ['n' => $n, 'slug' => is_array($t->rewrite) && isset($t->rewrite['slug']) ? $t->rewrite['slug'] : null];
}

// Contenus de démonstration : tout ce dont l'adresse commence par /portfolio/ ou /team/
$demo = [];
foreach ($types as $t) {
    if (in_array($t->name, ['post', 'page', 'attachment'], true)) continue;
    $ids = get_posts(['post_type' => $t->name, 'post_status' => 'publish', 'numberposts' => 300, 'fields' => 'ids']);
    foreach ($ids as $id) {
        $path = (string) wp_parse_url(get_permalink($id), PHP_URL_PATH);
        if (preg_match('#^/(portfolio|team)/#', $path)) $demo[] = ['id' => $id, 'type' => $t->name, 'titre' => get_the_title($id), 'chemin' => $path];
    }
}
$out['demo'] = $demo;

// Pages à corriger
$slugs = ['blog', 'devenir-partenaire', 'mentions-legales', 'conditions-generales-dutilisation', 'politique-de-confidentialite-2', 'nosrealisations', 'nos-services', 'coming-soon'];
$pages = [];
foreach ($slugs as $s) {
    $p = get_page_by_path($s);
    if (!$p) { $pages[$s] = null; continue; }
    $c = $p->post_content;
    $pages[$s] = [
        'id' => $p->ID, 'titre' => $p->post_title, 'statut' => $p->post_status,
        'modele' => get_page_template_slug($p->ID), 'editeur' => vl_builder($p->ID),
        'h1_dans_contenu' => (bool) preg_match('#<h1|"header_size":"h1"|"title_tag":"h1"#i', $c . get_post_meta($p->ID, '_elementor_data', true)),
        'longueur' => strlen($c), 'debut' => mb_substr(wp_strip_all_tags($c), 0, 160),
        'meta_desc' => vl_meta_desc($p->ID, $seo),
    ];
}
$out['pages'] = $pages;

function vl_out($o) { echo wp_json_encode($o, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }
if ($mode === 'diag') vl_out($out);
unset($out['plugins'], $out['types'], $out['demo']);

// ---------- Lot 2 : inventaire (lecture seule) ----------
function vl_images($els, &$liste) {
    foreach ((array) $els as $k => $v) {
        if (is_array($v)) {
            if (isset($v['id'], $v['url']) && is_numeric($v['id']) && preg_match('#\.(jpe?g|png|webp|gif|svg)#i', (string) $v['url'])) $liste[(int) $v['id']] = (string) $v['url'];
            vl_images($v, $liste);
        }
    }
}
if ($mode === 'diag2') {
    $seo_titres = (array) get_option('wpseo_titles', []);
    $out['yoast_noindex'] = ['tag' => $seo_titres['noindex-tax-post_tag'] ?? null, 'category' => $seo_titres['noindex-tax-category'] ?? null, 'portfolio' => $seo_titres['noindex-portfolio'] ?? null, 'titre_article' => $seo_titres['title-post'] ?? null];
    $posts = [];
    foreach (get_posts(['post_type' => ['post', 'portfolio'], 'post_status' => 'publish', 'numberposts' => 200]) as $p) {
        $el = (string) get_post_meta($p->ID, '_elementor_data', true);
        preg_match_all('#<h1[^>]*>(.*?)</h1>#is', $p->post_content, $m);
        $posts[] = [
            'id' => $p->ID, 'type' => $p->post_type, 'titre' => $p->post_title, 'slug' => urldecode($p->post_name),
            'desc' => (string) get_post_meta($p->ID, '_yoast_wpseo_metadesc', true), 'titre_seo' => (string) get_post_meta($p->ID, '_yoast_wpseo_title', true),
            'noindex' => (string) get_post_meta($p->ID, '_yoast_wpseo_meta-robots-noindex', true),
            'editeur' => vl_builder($p->ID), 'h1_contenu' => array_map('wp_strip_all_tags', $m[1]),
            'h1_elementor' => substr_count($el, '"header_size":"h1"'),
            'texte' => mb_substr(trim(preg_replace('/\s+/u', ' ', wp_strip_all_tags(strip_shortcodes($p->post_content)))), 0, $p->post_type === 'post' ? 900 : 250),
        ];
    }
    $out['contenus'] = $posts;
    $termes = [];
    $tm = (array) get_option('wpseo_taxonomy_meta', []);
    foreach (['category', 'post_tag'] as $tax) foreach (get_terms(['taxonomy' => $tax, 'hide_empty' => false]) as $t) {
        $termes[] = ['tax' => $tax, 'id' => $t->term_id, 'nom' => $t->name, 'slug' => $t->slug, 'n' => $t->count, 'parent' => $t->parent, 'desc' => $tm[$tax][$t->term_id]['wpseo_desc'] ?? ''];
    }
    $out['termes'] = $termes;
    // Page Blog : structure Elementor
    $b = json_decode((string) get_post_meta(1419, '_elementor_data', true), true);
    $out['blog_structure'] = array_map(function ($e) { return ($e['elType'] ?? '?') . ' / ' . implode(',', array_map(function ($c) { return ($c['elType'] ?? '?') . ':' . implode('+', array_map(function ($w) { return $w['widgetType'] ?? ($w['elType'] ?? '?'); }, $c['elements'] ?? [])); }, $e['elements'] ?? [])); }, (array) $b);
    // Images de la page Nos services sans texte alternatif
    $imgs = [];
    vl_images(json_decode((string) get_post_meta(6782, '_elementor_data', true), true), $imgs);
    $sans = [];
    foreach ($imgs as $id => $url) if (trim((string) get_post_meta($id, '_wp_attachment_image_alt', true)) === '') $sans[] = ['id' => $id, 'url' => $url, 'titre' => get_the_title($id)];
    $out['services_images'] = ['total' => count($imgs), 'sans_alt' => $sans];
    vl_out($out);
}

if ($mode === 'diag5') {
    $data = json_decode((string) get_post_meta(6782, '_elementor_data', true), true);
    $r = [];
    foreach ((array) $data as $i => $sec) {
        $j = wp_json_encode($sec, JSON_UNESCAPED_UNICODE);
        $s = $sec['settings'] ?? [];
        $r[] = "bloc $i : " . (strpos($j, 'What Our Clients') !== false ? 'AVIS CLIENTS ' : '') . 'masqué ordi=' . ($s['hide_desktop'] ?? '-') . ' tablette=' . ($s['hide_tablet'] ?? '-') . ' mobile=' . ($s['hide_mobile'] ?? '-') . ' | ' . mb_substr(wp_strip_all_tags(preg_replace('/"(id|url|_?[a-z_]*image[a-z_]*)":"[^"]*"/', '', $j)), 0, 0);
    }
    $out['blocs'] = $r; unset($out['pages']); vl_out($out);
}
// ---------- Lot 4 : inventaire des services (lecture seule) ----------
function vl_resume($els, $prof, &$lignes) {
    foreach ((array) $els as $e) {
        $s = $e['settings'] ?? [];
        $txt = [];
        foreach (['title', 'title_text', 'description_text', 'editor', 'text', 'button_text', 'tab_title'] as $k) if (!empty($s[$k]) && is_string($s[$k])) $txt[] = $k . '=' . mb_substr(trim(preg_replace('/\s+/u', ' ', wp_strip_all_tags($s[$k]))), 0, 140);
        $liens = [];
        array_walk_recursive($s, function ($v, $k) use (&$liens) { if ($k === 'url' && is_string($v) && $v !== '' && !preg_match('#\.(jpe?g|png|webp|gif|svg)$#i', $v)) $liens[] = $v; });
        $type = ($e['elType'] ?? '?') === 'widget' ? ($e['widgetType'] ?? '?') : ($e['elType'] ?? '?');
        if ($txt || $liens || ($e['elType'] ?? '') !== 'widget') $lignes[] = str_repeat('  ', $prof) . $type . ($txt ? ' | ' . implode(' | ', $txt) : '') . ($liens ? ' -> ' . implode(' , ', array_unique($liens)) : '');
        if (!empty($e['elements'])) vl_resume($e['elements'], $prof + 1, $lignes);
    }
}
if ($mode === 'diag4') {
    $l = [];
    vl_resume(json_decode((string) get_post_meta(6782, '_elementor_data', true), true), 0, $l);
    $out['nos_services'] = $l;
    $l = [];
    vl_resume(json_decode((string) get_post_meta(3764, '_elementor_data', true), true), 0, $l);
    $out['fiche_ascenseurs'] = $l;
    $out['fiche_ascenseurs_modele'] = get_page_template_slug(3764) . ' / ' . vl_builder(3764);
    $menus = [];
    foreach (wp_get_nav_menus() as $m) foreach ((array) wp_get_nav_menu_items($m->term_id) as $it) $menus[] = $m->name . ' : ' . $it->title . ' -> ' . $it->url;
    $out['menus'] = $menus;
    // Qui fait un lien vers les fiches du portfolio ?
    global $wpdb;
    $liens = [];
    foreach (['monte-voitures', 'monte-malades', 'monte-fauteuils', 'escalators', 'ascenseurs', 'monte-charges', 'portfolio'] as $slug) {
        $ids = $wpdb->get_col($wpdb->prepare("SELECT DISTINCT p.ID FROM {$wpdb->posts} p LEFT JOIN {$wpdb->postmeta} m ON m.post_id=p.ID AND m.meta_key='_elementor_data' WHERE p.post_status='publish' AND p.post_type NOT IN ('revision','portfolio') AND ((p.post_content LIKE %s AND p.post_content LIKE %s) OR (m.meta_value LIKE %s AND m.meta_value LIKE %s))", '%portfolio%', '%' . $slug . '%', '%portfolio%', '%' . $slug . '%'));
        $liens[$slug] = array_map(function ($i) { return $i . ' ' . get_post_type($i) . ' ' . get_the_title($i); }, $ids);
    }
    $out['liens_vers_portfolio'] = $liens;
    unset($out['pages']);
    vl_out($out);
}

// ---------- Lot 3 : archives auteur et taxonomies du portfolio hors de Google ----------
if ($mode === 'appliquer3' || $mode === 'restaurer3') {
    $racine = dirname(rtrim(ABSPATH, '/'));
    if ($mode === 'restaurer3') {
        $f = glob($racine . '/vl-sauvegarde-lot3-*.json'); sort($f);
        $S = $f ? json_decode(file_get_contents(end($f)), true) : null;
        if (!$S) { $out['erreur'] = 'aucune sauvegarde du lot 3'; vl_out($out); }
        update_option('wpseo_titles', $S['wpseo_titles']);
        $out['restaure'] = basename(end($f)); vl_out($out);
    }
    $titres = get_option('wpseo_titles', []);
    $c = $racine . '/vl-sauvegarde-lot3-' . gmdate('Ymd-His') . '.json';
    if (!file_put_contents($c, wp_json_encode(['wpseo_titles' => $titres], JSON_UNESCAPED_UNICODE))) { $out['erreur'] = 'sauvegarde impossible'; vl_out($out); }
    $out['sauvegarde'] = basename($c);
    $cles = ['noindex-author-wpseo'];
    foreach (get_object_taxonomies('portfolio') as $tax) $cles[] = 'noindex-tax-' . $tax;
    foreach ($cles as $k) {
        if (class_exists('WPSEO_Options')) WPSEO_Options::set($k, true); else { $titres[$k] = true; update_option('wpseo_titles', $titres); }
    }
    $out['noindex'] = $cles;
    $termes = [];
    foreach (get_object_taxonomies('portfolio') as $tax) foreach (get_terms(['taxonomy' => $tax, 'hide_empty' => false]) as $t) $termes[] = "$tax:{$t->slug} ({$t->count})";
    $out['termes_portfolio'] = $termes;
    vl_out($out);
}

// ---------- Lot 2 : simulation / application / restauration ----------
function vl_indexable($type, $id, $champs) {
    global $wpdb;
    $t = $wpdb->prefix . 'yoast_indexable';
    if ($wpdb->get_var($wpdb->prepare('SHOW TABLES LIKE %s', $t)) !== $t) return;
    $wpdb->update($t, $champs, ['object_id' => $id, 'object_type' => $type]);
}
function vl_yoast_option($cle, $val) {
    if (class_exists('WPSEO_Options')) { WPSEO_Options::set($cle, $val); return; }
    $o = (array) get_option('wpseo_titles', []); $o[$cle] = $val; update_option('wpseo_titles', $o);
}
if (in_array($mode, ['simuler2', 'appliquer2', 'restaurer2'], true)) {
    $racine = dirname(rtrim(ABSPATH, '/'));
    if ($mode === 'restaurer2') {
        $f = glob($racine . '/vl-sauvegarde-lot2-*.json'); sort($f);
        $S = $f ? json_decode(file_get_contents(end($f)), true) : null;
        if (!$S) { $out['erreur'] = 'aucune sauvegarde du lot 2'; vl_out($out); }
        foreach ($S['posts'] as $id => $p) {
            foreach ($p['meta'] as $k => $v) update_post_meta((int) $id, $k, wp_slash($v));
            if (isset($p['contenu'])) wp_update_post(['ID' => (int) $id, 'post_content' => wp_slash($p['contenu'])]);
        }
        update_option('wpseo_taxonomy_meta', $S['taxonomy_meta']);
        foreach ($S['yoast_titles'] as $k => $v) vl_yoast_option($k, $v);
        foreach ($S['tags'] as $nom) wp_insert_term($nom, 'post_tag');
        foreach ($S['alt'] as $id => $v) update_post_meta((int) $id, '_wp_attachment_image_alt', $v);
        if (class_exists('\Elementor\Plugin')) \Elementor\Plugin::$instance->files_manager->clear_cache();
        $out['restaure'] = basename(end($f));
        vl_out($out);
    }
    $D = json_decode((string) @file_get_contents(__DIR__ . '/vl-donnees-' . $CLE . '.json'), true);
    if (!is_array($D) || empty($D['lot2'])) { $out['erreur'] = 'données absentes'; vl_out($out); }
    $L = $D['lot2'];
    $ecrire = ($mode === 'appliquer2');
    $titres_yoast = (array) get_option('wpseo_titles', []);
    $S = ['date' => gmdate('c'), 'posts' => [], 'taxonomy_meta' => get_option('wpseo_taxonomy_meta', []), 'yoast_titles' => [], 'tags' => [], 'alt' => []];
    $portfolio = get_posts(['post_type' => 'portfolio', 'post_status' => 'publish', 'numberposts' => 200, 'fields' => 'ids']);
    $ids = array_unique(array_merge(array_map('intval', array_keys($L['posts'])), $L['double_h1'], [(int) $L['blog_h1']['page']], $portfolio));
    foreach ($ids as $id) {
        $m = [];
        foreach (['_yoast_wpseo_title', '_yoast_wpseo_metadesc', '_yoast_wpseo_meta-robots-noindex', '_elementor_data'] as $k) $m[$k] = (string) get_post_meta($id, $k, true);
        $S['posts'][$id] = ['meta' => $m];
        if (in_array($id, $L['double_h1'], true)) $S['posts'][$id]['contenu'] = get_post_field('post_content', $id);
    }
    foreach (['noindex-tax-post_tag', 'noindex-ptarchive-portfolio', 'noindex-portfolio'] as $k) $S['yoast_titles'][$k] = $titres_yoast[$k] ?? false;
    foreach ($L['alt'] as $id => $t) $S['alt'][$id] = (string) get_post_meta((int) $id, '_wp_attachment_image_alt', true);
    if ($ecrire) {
        $c = $racine . '/vl-sauvegarde-lot2-' . gmdate('Ymd-His') . '.json';
        $S['tags'] = array_values($L['tags_vides_a_supprimer']);
        $ok = file_put_contents($c, wp_json_encode($S, JSON_UNESCAPED_UNICODE));
        if (!$ok) { $out['erreur'] = 'sauvegarde impossible, rien n\'a été modifié'; vl_out($out); }
        $out['sauvegarde'] = basename($c) . " ($ok octets)";
    }
    // a. Titres SEO et descriptions des articles (seulement s'ils sont vides)
    $r = [];
    foreach ($L['posts'] as $id => $td) {
        $id = (int) $id; $p = get_post($id);
        if (!$p || $p->post_type !== 'post') { $r[] = "IGNORÉ $id"; continue; }
        $fait = [];
        if (get_post_meta($id, '_yoast_wpseo_title', true) === '') { $fait[] = 'titre'; if ($ecrire) { update_post_meta($id, '_yoast_wpseo_title', $td[0]); vl_indexable('post', $id, ['title' => $td[0]]); } }
        if (get_post_meta($id, '_yoast_wpseo_metadesc', true) === '') { $fait[] = 'description'; if ($ecrire) { update_post_meta($id, '_yoast_wpseo_metadesc', $td[1]); vl_indexable('post', $id, ['description' => $td[1]]); } }
        $r[] = "OK $id " . implode('+', $fait) . ' : ' . $p->post_title;
    }
    $out['articles'] = $r;
    // b. Descriptions des catégories
    $r = []; $tm = (array) get_option('wpseo_taxonomy_meta', []);
    foreach ($L['categories'] as $id => $txt) {
        $t = get_term((int) $id, 'category');
        if (!$t || is_wp_error($t) || !empty($tm['category'][$id]['wpseo_desc'])) { $r[] = "IGNORÉ $id"; continue; }
        $tm['category'][(int) $id]['wpseo_desc'] = $txt;
        if ($ecrire) vl_indexable('term', (int) $id, ['description' => $txt]);
        $r[] = "OK $id " . $t->name;
    }
    if ($ecrire) update_option('wpseo_taxonomy_meta', $tm);
    $out['categories'] = $r;
    // c. Étiquettes : suppression des 6 étiquettes vides du thème, archives d'étiquettes hors de Google
    $r = [];
    foreach ($L['tags_vides_a_supprimer'] as $id => $nom) {
        $t = get_term((int) $id, 'post_tag');
        if (!$t || is_wp_error($t) || $t->count > 0 || $t->slug !== $nom) { $r[] = "IGNORÉ $id $nom"; continue; }
        if ($ecrire) wp_delete_term((int) $id, 'post_tag');
        $r[] = "OK supprimée $nom";
    }
    if ($ecrire) vl_yoast_option('noindex-tax-post_tag', true);
    $r[] = 'archives d\'étiquettes : noindex (avant : ' . var_export($S['yoast_titles']['noindex-tax-post_tag'], true) . ')';
    $out['etiquettes'] = $r;
    // d. Portfolio (textes de démonstration en anglais) : hors de Google, pages conservées
    if ($ecrire) {
        foreach ($portfolio as $id) { update_post_meta($id, '_yoast_wpseo_meta-robots-noindex', '1'); vl_indexable('post', $id, ['is_robots_noindex' => 1]); }
        vl_yoast_option('noindex-ptarchive-portfolio', true);
    }
    $out['portfolio'] = count($portfolio) . ' fiches + page d\'archive en noindex';
    // e. Doubles H1 dans les articles : le H1 du texte devient H2 (le titre de l'article reste le H1)
    $r = [];
    foreach ($L['double_h1'] as $id) {
        $c = get_post_field('post_content', $id);
        $n = preg_match_all('#<h1(\s|>)#i', $c);
        $el = (string) get_post_meta($id, '_elementor_data', true);
        $ne = preg_match_all('#<h1(\s|>)#i', $el);
        if ($ecrire) {
            if ($n) { global $wpdb; $wpdb->update($wpdb->posts, ['post_content' => preg_replace(['#<h1(\s|>)#i', '#</h1>#i'], ['<h2$1', '</h2>'], $c)], ['ID' => $id]); clean_post_cache($id); }
            if ($ne) update_post_meta($id, '_elementor_data', wp_slash(preg_replace(['#<h1(\s|>)#i', '#<\\\\?/h1>#i'], ['<h2$1', '</h2>'], $el)));
        }
        $r[] = "OK $id : $n H1 dans le texte, $ne dans Elementor -> H2";
    }
    $out['double_h1'] = $r;
    // f. Page Blog : un titre H1 au-dessus de la liste des articles
    $bid = (int) $L['blog_h1']['page'];
    $b = json_decode((string) get_post_meta($bid, '_elementor_data', true), true);
    if (is_array($b) && isset($b[0]['elements'][0]['elements']) && strpos(wp_json_encode($b, JSON_UNESCAPED_UNICODE), '"header_size":"h1"') === false) {
        array_unshift($b[0]['elements'][0]['elements'], ['id' => vl_id(), 'elType' => 'widget', 'widgetType' => 'heading', 'settings' => ['title' => $L['blog_h1']['texte'], 'header_size' => 'h1', '_margin' => ['unit' => 'px', 'top' => '0', 'right' => '0', 'bottom' => '30', 'left' => '0', 'isLinked' => false]], 'elements' => []]);
        if ($ecrire) update_post_meta($bid, '_elementor_data', wp_slash(wp_json_encode($b)));
        $out['blog_h1'] = 'OK titre H1 ajouté en haut de la colonne du blog';
    } else $out['blog_h1'] = 'IGNORÉ';
    // g. Textes alternatifs des images (seulement s'ils sont vides)
    $r = [];
    foreach ($L['alt'] as $id => $txt) {
        if ($S['alt'][$id] !== '' || get_post_type((int) $id) !== 'attachment') { $r[] = "IGNORÉ $id"; continue; }
        if ($ecrire) update_post_meta((int) $id, '_wp_attachment_image_alt', $txt);
        $r[] = "OK $id $txt";
    }
    $out['alt'] = $r;
    if ($ecrire) {
        if (class_exists('\Elementor\Plugin')) \Elementor\Plugin::$instance->files_manager->clear_cache();
        if (function_exists('wp_cache_flush')) wp_cache_flush();
    }
    unset($out['pages']);
    vl_out($out);
}

// ---------- Simulation, application et restauration ----------
$fichier = __DIR__ . '/vl-donnees-' . $CLE . '.json';
$D = file_exists($fichier) ? json_decode(file_get_contents($fichier), true) : null;
if (!is_array($D) && $mode !== 'restaurer') { $out['erreur'] = 'données absentes'; vl_out($out); }
$ecrire = ($mode === 'appliquer');
$dossier_sauvegarde = dirname(rtrim(ABSPATH, '/'));

function vl_norm($s) { return trim(mb_strtolower(preg_replace('/\s+/u', ' ', wp_strip_all_tags((string) $s)))); }
// Liste les titres (widgets « heading ») d'une page Elementor, dans l'ordre d'affichage
function vl_titres($els, $chemin, &$liste) {
    foreach ((array) $els as $i => $e) {
        $p = array_merge($chemin, [$i]);
        if (($e['elType'] ?? '') === 'widget' && ($e['widgetType'] ?? '') === 'heading') {
            $liste[] = ['chemin' => $p, 'texte' => vl_norm($e['settings']['title'] ?? ''), 'balise' => $e['settings']['header_size'] ?? 'h2 (défaut)'];
        }
        if (!empty($e['elements'])) vl_titres($e['elements'], $p, $liste);
    }
}
function vl_regler_balise(&$els, $chemin, $balise) {
    $ref = &$els;
    foreach ($chemin as $n => $i) { if ($n > 0) $ref = &$ref['elements']; $ref = &$ref[$i]; }
    $ref['settings']['header_size'] = $balise;
}
function vl_id() { return substr(bin2hex(random_bytes(4)), 0, 7); }
function vl_yoast_desc($id, $txt) {
    global $wpdb;
    update_post_meta($id, '_yoast_wpseo_metadesc', $txt);
    $t = $wpdb->prefix . 'yoast_indexable';
    if ($wpdb->get_var($wpdb->prepare('SHOW TABLES LIKE %s', $t)) === $t) {
        $wpdb->update($t, ['description' => $txt], ['object_id' => $id, 'object_type' => 'post']);
    }
}

if ($mode === 'restaurer') {
    $f = glob($dossier_sauvegarde . '/vl-sauvegarde-seo-*.json');
    sort($f);
    $S = $f ? json_decode(file_get_contents(end($f)), true) : null;
    if (!$S) { $out['erreur'] = 'aucune sauvegarde'; vl_out($out); }
    foreach ($S['pages'] as $id => $p) {
        update_post_meta((int) $id, '_elementor_data', wp_slash($p['elementor']));
        vl_yoast_desc((int) $id, (string) $p['metadesc']);
    }
    add_filter('wp_untrash_post_status', function ($s, $id, $prev) { return $prev; }, 10, 3);
    foreach ($S['corbeille'] as $id) wp_untrash_post((int) $id);
    if (class_exists('\Elementor\Plugin')) \Elementor\Plugin::$instance->files_manager->clear_cache();
    $out['restaure'] = basename(end($f));
    vl_out($out);
}

$S = ['date' => gmdate('c'), 'pages' => [], 'corbeille' => []];
$touche = array_unique(array_merge(array_keys($D['meta']), array_keys($D['h1']), [(string) $D['realisations']['page']]));
foreach ($touche as $id) {
    $S['pages'][$id] = ['elementor' => (string) get_post_meta((int) $id, '_elementor_data', true), 'metadesc' => (string) get_post_meta((int) $id, '_yoast_wpseo_metadesc', true)];
}
if ($ecrire) {
    $chemin_sauvegarde = $dossier_sauvegarde . '/vl-sauvegarde-seo-' . gmdate('Ymd-His') . '.json';
    $ok = file_put_contents($chemin_sauvegarde, wp_json_encode(array_merge($S, ['corbeille' => array_keys($D['demo'] + $D['corbeille_pages'])]), JSON_UNESCAPED_UNICODE));
    if (!$ok) { $out['erreur'] = 'sauvegarde impossible, rien n\'a été modifié'; vl_out($out); }
    $out['sauvegarde'] = basename($chemin_sauvegarde) . ' (' . $ok . ' octets, hors du dossier public)';
}

// 1. Corbeille : uniquement les éléments dont le type et le titre correspondent exactement
$res = [];
foreach ($D['demo'] + $D['corbeille_pages'] as $id => $titre) {
    $p = get_post((int) $id);
    $okp = $p && $p->post_status === 'publish' && $p->post_title === $titre && in_array($p->post_type, ['portfolio', 'team', 'page'], true) && ($p->post_type !== 'page' || (int) $id === 63);
    if ($okp && $ecrire) $okp = (bool) wp_trash_post((int) $id);
    $res[] = ($okp ? 'OK ' : 'IGNORÉ ') . $id . ' ' . $titre;
}
$out['corbeille'] = $res;

// 2. Meta descriptions Yoast (seulement si vide)
$res = [];
foreach ($D['meta'] as $id => $txt) {
    $avant = (string) get_post_meta((int) $id, '_yoast_wpseo_metadesc', true);
    if ($avant !== '') { $res[] = "IGNORÉ $id (déjà une description)"; continue; }
    if ($ecrire) vl_yoast_desc((int) $id, $txt);
    $res[] = "OK $id " . get_the_title((int) $id);
}
$out['meta'] = $res;

// 3. H1 : le titre Elementor qui reprend le nom de la page devient H1 (sinon le premier titre)
$res = [];
$donnees = [];
foreach ($D['h1'] as $id => $nom) {
    $data = json_decode((string) get_post_meta((int) $id, '_elementor_data', true), true);
    if (!is_array($data)) { $res[] = "IGNORÉ $id (pas de données Elementor)"; continue; }
    $liste = [];
    vl_titres($data, [], $liste);
    foreach ($liste as $t) if ($t['balise'] === 'h1') { $res[] = "IGNORÉ $id (a déjà un H1)"; continue 2; }
    $choix = null;
    foreach ($liste as $t) if ($t['texte'] !== '' && mb_strpos($t['texte'], vl_norm($nom)) !== false) { $choix = $t; break; }
    if (!$choix) foreach ($liste as $t) if ($t['texte'] !== '') { $choix = $t; break; }
    if (!$choix) { $res[] = "IGNORÉ $id (aucun titre)"; continue; }
    vl_regler_balise($data, $choix['chemin'], 'h1');
    $donnees[$id] = $data;
    $res[] = "OK $id " . get_the_title((int) $id) . " : « {$choix['texte']} » {$choix['balise']} -> h1 (" . count($liste) . ' titres sur la page)';
}
$out['h1'] = $res;

// 4. Texte de la page « Nos réalisations », inséré après le premier bloc
$pid = (string) $D['realisations']['page'];
$data = $donnees[$pid] ?? json_decode((string) get_post_meta((int) $pid, '_elementor_data', true), true);
if (is_array($data) && strpos(wp_json_encode($data, JSON_UNESCAPED_UNICODE), 'Des Home Lifts installés partout') === false) {
    $widget = ['id' => vl_id(), 'elType' => 'widget', 'widgetType' => 'text-editor', 'settings' => ['editor' => $D['realisations']['html']], 'elements' => []];
    $type = $data[0]['elType'] ?? 'section';
    if ($type === 'container') {
        $bloc = ['id' => vl_id(), 'elType' => 'container', 'isInner' => false, 'settings' => ['content_width' => 'boxed', 'padding' => ['unit' => 'px', 'top' => '60', 'right' => '20', 'bottom' => '40', 'left' => '20', 'isLinked' => false]], 'elements' => [$widget]];
    } else {
        $bloc = ['id' => vl_id(), 'elType' => 'section', 'isInner' => false, 'settings' => ['padding' => ['unit' => 'px', 'top' => '60', 'right' => '20', 'bottom' => '40', 'left' => '20', 'isLinked' => false]], 'elements' => [['id' => vl_id(), 'elType' => 'column', 'isInner' => false, 'settings' => ['_column_size' => 100], 'elements' => [$widget]]]];
    }
    array_splice($data, 1, 0, [$bloc]);
    $donnees[$pid] = $data;
    $out['realisations'] = "OK bloc « $type » inséré en position 2 sur " . count($data) . ' blocs';
} else {
    $out['realisations'] = 'IGNORÉ (texte déjà présent ou page illisible)';
}

if ($ecrire) {
    foreach ($donnees as $id => $data) update_post_meta((int) $id, '_elementor_data', wp_slash(wp_json_encode($data)));
    if (class_exists('\Elementor\Plugin')) \Elementor\Plugin::$instance->files_manager->clear_cache();
    if (function_exists('wp_cache_flush')) wp_cache_flush();
    $out['sauvegarde_complete'] = $S;
}
vl_out($out);
