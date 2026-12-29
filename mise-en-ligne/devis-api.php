<?php
// Relais vers le formulaire devis demande.vip-lift.com.
// Le navigateur appelle ce fichier sur vip-lift.com (même site), et ce fichier transmet
// la demande à demande.vip-lift.com côté serveur : aucun réglage n'est nécessaire sur demande.vip-lift.com.

header('Content-Type: application/json; charset=utf-8');
// Passer à true quand /api/submit-lead du CRM accepte project.structure, project.habillage et project.finitionCabine.
const CRM_ACCEPTE_FINITIONS = false;
// La demande est traitée jusqu'au bout même si le visiteur ferme la page.
ignore_user_abort(true);
@set_time_limit(120);

$routes = ['estimate', 'submit-lead', 'submit-plan'];
$route  = $_GET['r'] ?? '';

if (!in_array($route, $routes, true) || ($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Requête invalide']);
    exit;
}

// N'accepter que les appels venant du site VIP Lift (un navigateur envoie toujours
// l'en-tête Origin sur un POST ; un robot qui appelle ce fichier directement est refusé).
$origin  = $_SERVER['HTTP_ORIGIN'] ?? '';
$referer = $_SERVER['HTTP_REFERER'] ?? '';
$okSite  = '#^https?://(www\.)?vip-lift\.com(/|$)#';
if (!preg_match($okSite, $origin) && !preg_match($okSite, $referer)) {
    http_response_code(403);
    echo json_encode(['success' => false, 'error' => 'Origine refusée']);
    exit;
}

// Anti-spam : limite le nombre de demandes par adresse IP et par heure.
$limites = ['estimate' => 60, 'submit-lead' => 5, 'submit-plan' => 5];
$ip      = $_SERVER['REMOTE_ADDR'] ?? 'inconnue';
$fichier = sys_get_temp_dir() . '/viplift_' . md5($ip . '|' . $route);
$maintenant = time();
$appels  = [];
if (is_file($fichier)) {
    $appels = array_filter(
        array_map('intval', explode(',', (string)file_get_contents($fichier))),
        fn($t) => $t > $maintenant - 3600
    );
}
$auDela = count($appels) >= $limites[$route];
if ($auDela && $route !== 'submit-lead' && $route !== 'estimate') {
    http_response_code(429);
    echo json_encode(['success' => false, 'error' => 'Trop de demandes, réessayez plus tard ou appelez-nous.']);
    exit;
}
$appels[] = $maintenant;
@file_put_contents($fichier, implode(',', $appels), LOCK_EX);

$headers = ['Accept: application/json'];
if (!empty($_SERVER['REMOTE_ADDR'])) {
    $headers[] = 'X-Forwarded-For: ' . $_SERVER['REMOTE_ADDR'];
}

// Secret partagé avec demande.vip-lift.com : la limite de calculs s'applique alors à chaque
// visiteur (X-Forwarded-For) et non à l'adresse unique de ce relais. Lu hors du dossier www.
$cfg = []; $cfgDir = dirname(__DIR__);
foreach ([dirname(__DIR__) . '/vip-lift-config.php', dirname(__DIR__, 2) . '/vip-lift-config.php'] as $f) {
    if (is_file($f)) {
        $cfg = include $f; $cfgDir = dirname($f);
        if (is_array($cfg) && !empty($cfg['relay_secret'])) {
            $headers[] = 'X-VipLift-Relay: ' . preg_replace('/[\r\n]/', '', (string)$cfg['relay_secret']);
        }
        break;
    }
}
$cfg = array_merge([
    'smtp_host' => 'smtp.mail.ovh.net', 'smtp_port' => 465, 'smtp_secure' => 'ssl',
    'smtp_user' => 'hello@vip-lift.com', 'smtp_pass' => '',
    'from' => 'hello@vip-lift.com', 'from_name' => 'Site VIP Lift', 'to' => 'hello@vip-lift.com',
], is_array($cfg) ? $cfg : []);

if ($route === 'submit-plan') {
    $f = $_FILES['file'] ?? null;
    if (!$f || $f['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Fichier manquant']);
        exit;
    }
    if ($f['size'] > 20 * 1024 * 1024) {
        http_response_code(413);
        echo json_encode(['success' => false, 'error' => 'Fichier trop volumineux']);
        exit;
    }
    $payload = [
        'opportunityId' => (string)($_POST['opportunityId'] ?? ''),
        'file'          => new CURLFile($f['tmp_name'], 'application/pdf', basename($f['name'])),
    ];
} else {
    $payload = file_get_contents('php://input');
    if ($payload === false || strlen($payload) > 50000 || json_decode($payload) === null) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Données invalides']);
        exit;
    }
    $headers[] = 'Content-Type: application/json';

    if ($route === 'submit-lead') {
        $donnees = json_decode($payload, true);
        // Champ piège rempli : le remplissage automatique de certains navigateurs le fait aussi chez de vrais
        // clients. On ne jette donc plus la demande : elle part au CRM (champ vidé) et l'e-mail le signale.
        if (is_array($donnees) && !empty($donnees['honeypot'])) {
            $suspect = true;
            $donnees['honeypot'] = '';
            $payload = json_encode($donnees, JSON_UNESCAPED_UNICODE);
        }
        // Finitions choisies dans le simulateur (structure, habillage, cabine) : toujours gardées
        // pour l'e-mail et le fichier ; transmises au CRM seulement quand il sait les recevoir.
        if (is_array($donnees)) {
            $original = $donnees;
            $f = is_array($donnees['finitions'] ?? null) ? $donnees['finitions'] : [];
            unset($donnees['finitions'], $donnees['configuration']);
            if (CRM_ACCEPTE_FINITIONS && is_array($donnees['project'] ?? null)) {
                foreach (['structure', 'habillage', 'finitionCabine'] as $k) {
                    if (!empty($f[$k])) $donnees['project'][$k] = ligne_txt($f[$k], 40);
                }
            }
            $payload = json_encode($donnees, JSON_UNESCAPED_UNICODE);
        }
    }
}

// Cache des estimations : le serveur de devis limite le nombre de calculs par adresse IP,
// et tous les visiteurs passent par ce relais (donc par la même adresse). On garde chaque
// résultat quelques heures pour ne pas épuiser cette limite.
if ($route === 'submit-lead' && $auDela) {
    $donnees = $original ?? json_decode($payload, true);
    sauvegarder_demande($cfg, $cfgDir, $donnees, 'non envoyée au CRM (trop de demandes depuis cette adresse)', '', count($appels) < 20);
    echo json_encode(['success' => true, 'leadId' => 'sauvegarde']);
    exit;
}

$cache = null;
if ($route === 'estimate') {
    $d = json_decode($payload, true);
    $cle = is_array($d) ? json_encode([
        (int)($d['levels'] ?? 0), (string)($d['emplacement'] ?? ''),
        (string)($d['produit'] ?? ''), mb_strtolower(trim((string)($d['wilaya'] ?? '')), 'UTF-8'),
    ]) : $payload;
    $cache = sys_get_temp_dir() . '/viplift_est_' . md5($cle);
    if (is_file($cache) && filemtime($cache) > time() - 6 * 3600) {
        echo file_get_contents($cache);
        exit;
    }
    // Trop d'estimations depuis cette adresse : pas d'appel au CRM, mais un budget quand même.
    if ($auDela) estimation_secours($d, $cache);
}

$ch = curl_init('https://demande.vip-lift.com/api/' . $route);
curl_setopt_array($ch, [
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $payload,
    CURLOPT_HTTPHEADER     => $headers,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 10,
    CURLOPT_TIMEOUT        => $route === 'estimate' ? 15 : 40,
]);
$response = curl_exec($ch);
$status   = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($cache) {
    $j = json_decode((string)$response, true);
    if ($status === 200 && !empty($j['success'])) {
        @file_put_contents($cache, $response, LOCK_EX);
    } elseif (is_file($cache)) {
        // Le serveur de devis refuse ou ne répond pas : on sert le dernier calcul connu.
        echo file_get_contents($cache);
        exit;
    } else {
        // Ni réponse du CRM ni calcul connu : budget calculé avec les tarifs de secours.
        estimation_secours($d, null);
    }
}

// Le CRM n'accepte pas encore plus de 10 niveaux : on lui envoie la demande avec 10 niveaux,
// et l'e-mail (et le fichier) gardent le vrai nombre de niveaux demandé par le client.
$niveauxReels = 0;
if ($route === 'submit-lead' && $status == 400) {
    $dd = json_decode($payload, true);
    $nv = is_array($dd) ? (int)($dd['project']['levels'] ?? 0) : 0;
    if ($nv > 10) {
        $niveauxReels = $nv;
        $dd['project']['levels'] = 10;
        $ch = curl_init('https://demande.vip-lift.com/api/submit-lead');
        curl_setopt_array($ch, [
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => json_encode($dd, JSON_UNESCAPED_UNICODE),
            CURLOPT_HTTPHEADER     => $headers,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT        => 40,
            CURLOPT_CONNECTTIMEOUT => 10,
        ]);
        $r2 = curl_exec($ch); $s2 = curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
        if ($r2 !== false && $s2) { $response = $r2; $status = $s2; }
    }
}

if ($route === 'submit-lead') {
    $donnees = $original ?? json_decode($payload, true);
    $rep = json_decode((string)$response, true);
    $leadId = is_array($rep) ? (string)($rep['leadId'] ?? '') : '';
    $crmOk = $status >= 200 && $status < 300 && !empty($rep['success']) && $leadId !== '' && $leadId !== 'ignored';
    $etat = $crmOk ? 'créée dans le CRM'
          : ($leadId === 'ignored' ? 'IGNORÉE par le CRM — à saisir à la main'
          : 'NON enregistrée dans le CRM (réponse ' . ($status ?: 'aucune') . ') — à saisir à la main');
    if (!empty($suspect)) $etat .= ' — champ piège rempli (remplissage automatique du navigateur ou robot)';
    if ($niveauxReels) $etat = '⚠ ' . $niveauxReels . ' NIVEAUX demandés (le CRM affiche 10, sa limite actuelle) — ' . $etat;
    $garde = sauvegarder_demande($cfg, $cfgDir, $donnees, $etat, $leadId, true);
    // Le CRM n'a pas pris la demande mais elle est gardée (fichier + e-mail) : le visiteur voit la confirmation.
    if (!$crmOk && $garde) {
        http_response_code(200);
        echo json_encode(['success' => true, 'leadId' => 'sauvegarde']);
        exit;
    }
}

if ($response === false || !$status) {
    http_response_code(502);
    echo json_encode(['success' => false, 'error' => 'Formulaire devis injoignable']);
    exit;
}

http_response_code($status);
echo $response;

/* ---------- Copie de chaque demande de devis : fichier hors www + e-mail ---------- */
function ligne_txt($s, $max = 200) { return mb_substr(trim(preg_replace('/[\r\n\t\x00-\x1F\x7F]+/u', ' ', (string)$s)), 0, $max); }

function sauvegarder_demande($cfg, $cfgDir, $d, $etat, $leadId, $avecEmail) {
    $d = is_array($d) ? $d : [];
    $c = is_array($d['client'] ?? null) ? $d['client'] : [];
    $p = is_array($d['project'] ?? null) ? $d['project'] : [];
    $TYPES = ['DEVIS' => 'Recevoir mon devis', 'SHOWROOM' => 'Visite du showroom', 'VISITE_SITE' => 'Visite technique sur site'];
    $type = $TYPES[$d['requestType'] ?? ''] ?? ligne_txt($d['requestType'] ?? '—', 40);
    $nom = ligne_txt(trim(($c['prenom'] ?? '') . ' ' . ($c['nom'] ?? '')), 120);
    $v = [
        'Demande' => $type, 'Nom' => $nom, 'Téléphone' => ligne_txt($c['telephone'] ?? ''), 'E-mail' => ligne_txt($c['email'] ?? ''),
        'Ville' => ligne_txt($c['ville'] ?? ''), 'Wilaya / pays' => ligne_txt($p['wilaya'] ?? ''),
        'Produit' => ligne_txt($p['produit'] ?? ''), 'Emplacement' => ligne_txt($p['emplacement'] ?? ''), 'Niveaux' => ligne_txt($p['levels'] ?? ''),
        'Finitions' => ligne_txt($d['configuration'] ?? '', 300),
        'Paiement visite' => ligne_txt(is_array($d['visite'] ?? null) ? ($d['visite']['modePaiement'] ?? '') : ''),
        'Source' => ligne_txt($d['source'] ?? ''),
    ];
    $ok = false;
    $csv = $cfgDir . '/vip-lift-demandes-site.csv';
    $neuf = !is_file($csv);
    if ($fh = @fopen($csv, 'a')) {
        if ($neuf) fputcsv($fh, array_merge(['date'], array_keys($v), ['CRM', 'référence CRM']));
        $ok = fputcsv($fh, array_merge([date('Y-m-d H:i')], array_values($v), [$etat, $leadId])) !== false;
        fclose($fh); @chmod($csv, 0600);
    }
    if ($avecEmail && $cfg['smtp_pass'] !== '') {
        $corps = "Nouvelle demande depuis le simulateur de vip-lift.com\n\n";
        foreach ($v as $k => $x) if ($x !== '') $corps .= "$k : $x\n";
        $corps .= "\nCRM : $etat" . ($leadId !== '' && $leadId !== 'ignored' && $leadId !== 'sauvegarde' ? " (réf. $leadId)" : '') . "\n";
        $alerte = strpos($etat, 'créée dans le CRM') !== false ? '' : '⚠ À SAISIR — ';
        $sujet = '[Demande site] ' . $alerte . ($nom ?: 'Sans nom') . ' — ' . $type . ((int)$v['Niveaux'] > 10 ? ' — ' . (int)$v['Niveaux'] . ' niveaux' : '') . ($v['Wilaya / pays'] ? ', ' . $v['Wilaya / pays'] : '');
        $mail = filter_var($v['E-mail'], FILTER_VALIDATE_EMAIL) ? $v['E-mail'] : $cfg['from'];
        try { smtp_envoi($cfg, $mail, $nom ?: 'Visiteur', $sujet, $corps); $ok = true; }
        catch (Exception $e) { error_log('VIP Lift demande devis : ' . $e->getMessage()); }
    }
    return $ok;
}

function smtp_envoi($cfg, $replyTo, $replyName, $sujet, $corps) {
    $hote = ($cfg['smtp_secure'] === 'ssl' ? 'ssl://' : '') . $cfg['smtp_host'];
    $ctx  = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $s = @stream_socket_client($hote . ':' . $cfg['smtp_port'], $en, $es, 20, STREAM_CLIENT_CONNECT, $ctx);
    if (!$s) throw new Exception("Connexion SMTP impossible ($es)");
    stream_set_timeout($s, 20);
    $lire = function () use ($s) { $r = ''; while (($l = fgets($s, 1024)) !== false) { $r .= $l; if (strlen($l) < 4 || $l[3] === ' ') break; } return $r; };
    $cmd  = function ($c, $attendu) use ($s, $lire) {
        if ($c !== null) fwrite($s, $c . "\r\n");
        $r = $lire();
        if ((int)substr($r, 0, 3) !== $attendu) throw new Exception('SMTP : ' . trim($r));
        return $r;
    };
    $cmd(null, 220); $cmd('EHLO vip-lift.com', 250); $cmd('AUTH LOGIN', 334);
    $cmd(base64_encode($cfg['smtp_user']), 334); $cmd(base64_encode($cfg['smtp_pass']), 235);
    $cmd('MAIL FROM:<' . $cfg['from'] . '>', 250); $cmd('RCPT TO:<' . $cfg['to'] . '>', 250); $cmd('DATA', 354);
    $enc = fn($t) => '=?UTF-8?B?' . base64_encode($t) . '?=';
    $hd = ['Date: ' . date('r'), 'From: ' . $enc($cfg['from_name']) . ' <' . $cfg['from'] . '>', 'To: <' . $cfg['to'] . '>',
           'Reply-To: ' . $enc($replyName) . ' <' . $replyTo . '>', 'Subject: ' . $enc($sujet),
           'Message-ID: <' . bin2hex(random_bytes(12)) . '@vip-lift.com>', 'MIME-Version: 1.0',
           'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64'];
    fwrite($s, implode("\r\n", $hd) . "\r\n\r\n" . chunk_split(base64_encode($corps), 76, "\r\n") . ".\r\n");
    $cmd(null, 250); fwrite($s, "QUIT\r\n"); fclose($s);
}

/* ---------- Budget de secours : tarifs relevés sur le CRM (tarifs-repli.php) ---------- */
function estimation_secours($d, $cache) {
    $d = is_array($d) ? $d : [];
    if ($cache && is_file($cache)) { echo file_get_contents($cache); exit; }
    $T = @include __DIR__ . '/tarifs-repli.php';
    $p = (string)($d['produit'] ?? ''); $n = (int)($d['levels'] ?? 0);
    if (!is_array($T) || !isset($T['base'][$p][$n])) {
        http_response_code(503);
        echo json_encode(['success' => false, 'error' => 'Estimation indisponible pour le moment.']);
        exit;
    }
    $w = mb_strtolower(trim((string)($d['wilaya'] ?? '')), 'UTF-8');
    if (isset($T['wilaya'][$w])) { $a = $T['wilaya'][$w]; }
    else {                                   // wilaya pas encore relevée : valeurs médianes
        $v = array_values($T['wilaya']); sort($v);
        $a = $v[intdiv(count($v), 2)];
    }
    echo json_encode(['success' => true, 'budgetEstime' => $T['base'][$p][$n] + $a[0],
                      'deliveryFee' => $a[1], 'visitePrice' => null, 'secours' => true]);
    exit;
}
