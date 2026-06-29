/* ─────────────────────────────────────────────────────────────
   Street Football DZ — landing page i18n
   Arabic (default, RTL) · French · English. Choice saved in localStorage.
   Values may contain inline HTML (<br>, <span class="gradient-text">…).
   ───────────────────────────────────────────────────────────── */

const I18N = {
  ar: {
    _dir: 'rtl',
    nav_play: 'العب الآن',
    nav_how: 'كيف يعمل',
    scroll_cue: 'مرّر ↓',
    hero_chip: '⚽ كرة الشارع · على الطريقة الجزائرية',
    hero_title: 'كوّن فريقك.<br><span class="gradient-text">سيطر على الحي.</span>',
    hero_sub: 'أنشئ فريقك، انشر مباراة، ودع الفرق تتحداك — اختر خصمك وتسلّق الدوري الجزائري لكرة الشارع. ملعب حيّك، في جيبك.',
    stat_wilayas: 'ولاية',
    stat_teams: 'فريق',
    stat_games: 'مباراة',
    how_chip: 'كيف يعمل',
    how_title: 'ثلاث خطوات إلى صافرة البداية',
    s1_title: 'أنشئ فريقاً أو انضم إليه',
    s1_text: 'ابدأ فريقاً ككابتن، أو انضم إلى أصدقائك برمز الفريق. كن في أي عدد من الفرق.',
    s2_title: 'انشر مباراة أو ابحث عنها',
    s2_text: 'ينشر الكباتن المباريات على الخريطة؛ ترسل الفرق طلباً للعب. المضيف يختار الخصم.',
    s3_title: 'العب وتسلّق الدوري',
    s3_text: 'سجّل النتيجة، قيّم خصمك، وارتقِ في ترتيب الدوري الجزائري.',
    feat_chip: 'مصمّم للحي',
    feat_title: 'أكثر من مجرد مباراة ودية',
    league_title: 'تسلّق <span class="gradient-text">الدوري الجزائري</span>',
    league_text: 'كل فوز وتعادل وخسارة يُحسب. تُرتَّب الفرق بالنقاط عبر كل الولايات الـ58 — تصدّر منطقتك، ثم البلاد.',
    ratings_title: '<span class="gradient-text">تقييمات</span> الفرق',
    ratings_text: 'بعد كل مباراة، قيّم المضيف. تظهر التقييمات على كل مباراة ينشرها — لتعرف مع من تلعب.',
    map_title: 'حدّد الملعب <span class="gradient-text">على الخريطة</span>',
    map_text: 'حدّد الملعب بدقة على الخريطة عند نشر المباراة — يضغط الخصوم لفتحه في الخرائط والوصول إليه.',
    mini1_title: 'العربية والفرنسية',
    mini1_text: 'العربية أولاً مع دعم كامل للكتابة من اليمين، والفرنسية بنقرة — لغتك، بطريقتك.',
    mini2_title: 'صلاحيات الكابتن',
    mini2_text: 'أدر فريقك، اختر الخصوم، وأبعد اللاعبين — أنت تدير الفريق.',
    mini3_title: 'نتائج عادلة',
    mini3_text: 'تُقفل النتائج بعد فترة تعديل قصيرة، والمباريات غير الملعوبة تُحسم تلقائياً.',
    cap_chip: 'للكباتن',
    cap_title: 'انشر مباراة. <span class="gradient-text">اختر من يلعب.</span>',
    cap_text: 'حدّد النمط والوقت والموقع بدقة، ثم راجع الفرق المتقدّمة واختر خصمك. أنت المتحكم من البداية حتى النهاية.',
    cap_li1: 'انشر مباريات 5/7/9/11 لاعب على الخريطة',
    cap_li2: 'راجع الطلبات واختر أفضل خصم',
    cap_li3: 'أدخل النتيجة وتسلّق الترتيب',
    cta_title: 'جاهز للعب؟',
    cta_text: 'افتح كرة الشارع في متصفحك — يعمل على أي هاتف، دون تثبيت.',
    foot_copy: '© 2026 كرة الشارع · Street Football DZ',
  },

  fr: {
    _dir: 'ltr',
    nav_play: 'Jouer',
    nav_how: 'Comment ça marche',
    scroll_cue: 'défiler ↓',
    hero_chip: '⚽ Le foot de rue · à l’algérienne',
    hero_title: 'Crée ton équipe.<br><span class="gradient-text">Domine le quartier.</span>',
    hero_sub: 'Crée ton équipe, publie un match et laisse les équipes te défier — choisis ton adversaire et grimpe dans le championnat algérien de foot de rue. Le terrain de ton quartier, dans ta poche.',
    stat_wilayas: 'Wilayas',
    stat_teams: 'Équipes',
    stat_games: 'Matchs',
    how_chip: 'Comment ça marche',
    how_title: 'Trois étapes avant le coup d’envoi',
    s1_title: 'Crée ou rejoins une équipe',
    s1_text: 'Lance une équipe en tant que capitaine, ou rejoins tes amis avec un code. Sois dans autant d’équipes que tu veux.',
    s2_title: 'Publie ou trouve un match',
    s2_text: 'Les capitaines publient des matchs sur la carte ; les équipes envoient une demande. L’hôte choisit l’adversaire.',
    s3_title: 'Joue et grimpe au classement',
    s3_text: 'Enregistre le résultat, note ton adversaire et grimpe dans le championnat algérien.',
    feat_chip: 'Conçu pour le quartier',
    feat_title: 'Plus qu’un simple match',
    league_title: 'Grimpe dans le <span class="gradient-text">championnat algérien</span>',
    league_text: 'Chaque victoire, nul et défaite compte. Les équipes sont classées par points dans les 58 wilayas — domine ta région, puis le pays.',
    ratings_title: 'Notes &amp; <span class="gradient-text">avis</span>',
    ratings_text: 'Après chaque match, note l’hôte. Les avis s’affichent sur chacun de ses matchs — pour savoir contre qui tu joues.',
    map_title: 'Localise le terrain <span class="gradient-text">sur la carte</span>',
    map_text: 'Place le terrain précis sur la carte en publiant un match — les adversaires l’ouvrent dans Maps et le trouvent.',
    mini1_title: 'Arabe & français',
    mini1_text: 'Arabe d’abord (RTL complet), français en un tap — ta langue, à ta façon.',
    mini2_title: 'Contrôles du capitaine',
    mini2_text: 'Gère ton équipe, choisis les adversaires et retire des joueurs — tu diriges l’équipe.',
    mini3_title: 'Résultats équitables',
    mini3_text: 'Les scores se verrouillent après une courte fenêtre d’édition, et les matchs non joués se règlent automatiquement.',
    cap_chip: 'Pour les capitaines',
    cap_title: 'Publie un match. <span class="gradient-text">Choisis qui joue.</span>',
    cap_text: 'Définis le format, l’heure et le lieu exact, puis examine les équipes candidates et choisis ton adversaire. Tu contrôles tout, du coup d’envoi au coup de sifflet final.',
    cap_li1: 'Publie des matchs à 5/7/9/11 sur la carte',
    cap_li2: 'Examine les demandes et choisis le meilleur adversaire',
    cap_li3: 'Saisis le résultat et grimpe au classement',
    cta_title: 'Prêt à jouer ?',
    cta_text: 'Ouvre Street Football DZ dans ton navigateur — sur tout téléphone, sans installation.',
    foot_copy: '© 2026 Street Football DZ',
  },

  en: {
    _dir: 'ltr',
    nav_play: 'Play Now',
    nav_how: 'How it works',
    scroll_cue: 'scroll ↓',
    hero_chip: '⚽ Street football · the Algerian way',
    hero_title: 'Build your team.<br><span class="gradient-text">Rule the street.</span>',
    hero_sub: 'Create your squad, post a game, and let teams challenge you — pick your opponent and climb Algeria’s street-football league. Your wilaya’s pitch, in your pocket.',
    stat_wilayas: 'Wilayas',
    stat_teams: 'Teams',
    stat_games: 'Games',
    how_chip: 'How it works',
    how_title: 'Three steps to kick-off',
    s1_title: 'Create or join a team',
    s1_text: 'Start a squad as captain, or join your friends with a team code. Be in as many teams as you like.',
    s2_title: 'Post or find a game',
    s2_text: 'Captains post games on the map; teams send a bid to play. The host picks the opponent.',
    s3_title: 'Play & climb the league',
    s3_text: 'Record the result, rate your opponent, and rise up the Algerian league standings.',
    feat_chip: 'Built for the neighbourhood',
    feat_title: 'More than a pick-up game',
    league_title: 'Climb the <span class="gradient-text">Algerian league</span>',
    league_text: 'Every win, draw and loss counts. Teams are ranked by points across all 58 wilayas — top your area, then the country.',
    ratings_title: 'Team <span class="gradient-text">ratings &amp; reviews</span>',
    ratings_text: 'After each game, rate the host. Reviews show on every game they post — so you know who you’re playing.',
    map_title: 'Pin the pitch <span class="gradient-text">on the map</span>',
    map_text: 'Set the exact field on a map when you post a game — opponents tap to open it in Maps and find the spot.',
    mini1_title: 'Arabic & French',
    mini1_text: 'Full RTL Arabic by default, with French on tap — your language, your way.',
    mini2_title: 'Captain controls',
    mini2_text: 'Manage your squad, pick opponents, and remove players — you run the team.',
    mini3_title: 'Fair results',
    mini3_text: 'Scores lock after a short edit window, and unplayed games auto-settle.',
    cap_chip: 'For captains',
    cap_title: 'Post a game. <span class="gradient-text">Pick who plays.</span>',
    cap_text: 'Set the format, time and exact location, then review the teams that bid and choose your opponent. You’re in control from kick-off to final whistle.',
    cap_li1: 'Post 5/7/9/11-a-side games on the map',
    cap_li2: 'Review bids and pick the best opponent',
    cap_li3: 'Enter the result and climb the standings',
    cta_title: 'Ready to ball?',
    cta_text: 'Open Street Football DZ in your browser — works on any phone, no install needed.',
    foot_copy: '© 2026 Street Football DZ',
  },
};

function applyLang(lang) {
  const dict = I18N[lang] || I18N.ar;
  document.documentElement.lang = lang;
  document.documentElement.dir = dict._dir;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] != null) el.innerHTML = dict[key];
  });

  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  try { localStorage.setItem('sfdz_lang', lang); } catch (_) {}
}

(function initLang() {
  let saved = 'ar';
  try { saved = localStorage.getItem('sfdz_lang') || 'ar'; } catch (_) {}
  applyLang(I18N[saved] ? saved : 'ar');

  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.addEventListener('click', () => applyLang(b.dataset.lang));
  });
})();
