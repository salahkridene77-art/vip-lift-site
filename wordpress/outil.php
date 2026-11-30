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

if ($mode === 'diag') { echo wp_json_encode($out, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }

http_response_code(400);
echo wp_json_encode(['erreur' => 'mode inconnu']);
