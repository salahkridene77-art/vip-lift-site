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
