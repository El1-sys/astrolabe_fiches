/**
 * ARCHIVES HISTORIQUES : LES MAÎTRES DU CIEL
 * Site secondaire : Fiches Biographiques & Concepts
 */

function setup() {
  noCanvas();

  // 1. DESIGN "CARNET D'ASTRONOME"
  createElement('style', `
    body { background: #fdfdfb; color: #333; font-family: 'Georgia', serif; margin: 0; line-height: 1.6; }
    header { background: #1a2a3a; color: #e0d5b0; padding: 40px 20px; text-align: center; border-bottom: 8px solid #c5a059; }
    h1 { font-variant: small-caps; letter-spacing: 3px; margin: 0; font-size: 2.2rem; }
    
    .nav-container { display: flex; justify-content: center; background: #2c3e50; padding: 10px 0; position: sticky; top: 0; z-index: 100; }
    .nav-btn { 
      background: none; color: #bdc3c7; border: 1px solid #7f8c8d; margin: 0 10px;
      padding: 8px 20px; cursor: pointer; border-radius: 20px; transition: 0.3s;
    }
    .nav-btn:hover { color: #fff; border-color: #fff; }
    .nav-btn.active-btn { background: #c5a059; color: #1a2a3a; border-color: #c5a059; }

    .main-content { max-width: 900px; margin: 40px auto; padding: 0 20px; }
    .page { display: none; animation: fadeIn 0.5s; }
    .active { display: block; }

    /* Style des Fiches */
    .biography-card { display: flex; gap: 30px; background: #fff; border: 1px solid #ddd; padding: 30px; border-radius: 4px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); }
    .bio-text { flex: 2; }
    .bio-data { flex: 1; background: #f9f9f7; padding: 20px; border-radius: 4px; border-left: 4px solid #c5a059; font-size: 0.9rem; }
    
    .concept-box { margin-top: 30px; padding: 25px; background: #f0f4f8; border-radius: 8px; }
    h2 { color: #1a2a3a; border-bottom: 2px solid #c5a059; display: inline-block; padding-bottom: 5px; }
    h3 { color: #c5a059; text-transform: uppercase; font-size: 1rem; margin-bottom: 10px; }

    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  `);

  // 2. HEADER & NAVIGATION
  let head = createElement('header');
  head.child(createElement('h1', 'Portraits de l\'Astronomie Ancienne'));
  head.child(createElement('p', 'De l\'observation d\'Hipparque à la synthèse de Ptolémée'));

  let nav = createDiv('').addClass('nav-container');
  let b1 = createButton('Hipparque de Nicée').parent(nav).addClass('nav-btn active-btn');
  let b2 = createButton('Claude Ptolémée').parent(nav).addClass('nav-btn');
  let b3 = createButton('Glossaire Technique').parent(nav).addClass('nav-btn');

  let container = createDiv('').addClass('main-content');

  // 3. PAGES (CONTENU DES FICHES)
  
  // --- PAGE HIPPARQUE ---
  let p1 = createDiv('').addClass('page active').parent(container);
  p1.html(`
    <div class="biography-card">
      <div class="bio-text">
        <h2>Hipparque de Nicée (-190 | -120 av. J.-C.)</h2>
        <p>Souvent qualifié de "père de l'astronomie", Hipparque est le premier à avoir allié l'observation systématique à la rigueur des mathématiques chaldéennes.</p>
        <p>Son chef-d'œuvre reste le premier catalogue stellaire recensant environ 850 étoiles, classées par éclat (le concept de magnitude). C'est en comparant ses propres données à des archives plus anciennes qu'il a perçu l'imperceptible : la Terre oscille sur son axe.</p>
        
        <div class="concept-box">
          <h3>La Découverte : La Précession</h3>
          <p>Il remarque que l'étoile Spica s'est décalée de 2° en 150 ans. Il comprend que les équinoxes se déplacent le long de l'écliptique. Ce cycle immense dure environ 25 800 ans.</p>
        </div>
      </div>
      <div class="bio-data">
        <h3>Fiche d'identité</h3>
        <p><b>Statut :</b> Observateur / Mathématicien</p>
        <p><b>Lieu :</b> Rhodes, Grèce</p>
        <p><b>Invention :</b> Trigonométrie sphérique</p>
        <p><b>Découverte :</b> Précession des équinoxes</p>
        <p><b>Outil :</b> Astrolabe primitif & Dioptre</p>
      </div>
    </div>
  `);

  // --- PAGE PTOLÉMÉE ---
  let p2 = createDiv('').addClass('page').parent(container);
  p2.html(`
    <div class="biography-card">
      <div class="bio-text">
        <h2>Claude Ptolémée (100 | 170 apr. J.-C.)</h2>
        <p>Vivant à Alexandrie sous l'Empire romain, Ptolémée n'était pas seulement astronome, mais aussi géographe et astrologue. Son but était de créer un système mathématique parfait capable de prédire l'avenir des astres.</p>
        <p>Il a compilé tout le savoir de son temps dans la "Grande Syntaxe Mathématique", que les traducteurs arabes nommeront plus tard l'<b>Almageste</b>.</p>
        
        <div class="concept-box">
          <h3>Le Concept : Les Épicycles</h3>
          <p>Pour expliquer pourquoi les planètes semblent reculer (rétrogradation) sans bouger la Terre du centre, il imagine que les planètes tournent sur un petit cercle (épicycle) qui circule lui-même sur un plus grand (déférent).</p>
        </div>
      </div>
      <div class="bio-data">
        <h3>Fiche d'identité</h3>
        <p><b>Statut :</b> Théoricien / Compilateur</p>
        <p><b>Lieu :</b> Alexandrie, Égypte</p>
        <p><b>Œuvre :</b> L'Almageste (13 volumes)</p>
        <p><b>Système :</b> Géocentrisme</p>
        <p><b>Objectif :</b> "Sauver les apparences"</p>
      </div>
    </div>
  `);

  // --- PAGE GLOSSAIRE ---
  let p3 = createDiv('').addClass('page').parent(container);
  p3.html(`
    <h2>Lexique de l'Astronomie de Position</h2>
    <div class="infobox">
      <p><b>Écliptique :</b> La ligne imaginaire que parcourt le Soleil dans le ciel au cours d'une année.</p>
      <p><b>Magnitude :</b> Échelle de luminosité des étoiles inventée par Hipparque.</p>
      <p><b>Mouvement Rétrograde :</b> Illusion d'optique où une planète semble reculer à cause de la différence de vitesse entre la Terre et elle.</p>
      <p><b>Zénith :</b> Le point situé verticalement au-dessus de la tête de l'observateur.</p>
    </div>
  `);

  // 4. LOGIQUE DE NAVIGATION
  const btns = [b1, b2, b3];
  const pages = [p1, p2, p3];

  btns.forEach((btn, i) => {
    btn.mousePressed(() => {
      btns.forEach(b => b.removeClass('active-btn'));
      btn.addClass('active-btn');
      pages.forEach(p => p.removeClass('active'));
      pages[i].addClass('active');
    });
  });
}