import { useState } from 'react'
import { Activity, ArrowLeft, ArrowRight, BookOpen, CirclePlay, Cog, Download, Gauge, Globe, HeartHandshake, LayoutGrid, Plane, RotateCcw, SearchCheck, ShieldCheck, Timer, Wrench } from 'lucide-react'
import { Apparition } from '../../composants/ui/Apparition.jsx'
import { Compteur } from '../../composants/ui/Compteur.jsx'
import { AnneauStat } from '../../composants/ui/AnneauStat.jsx'
import { CarteStat } from '../../composants/ui/CarteStat.jsx'
import { Carte } from '../../composants/ui/Carte.jsx'
import { Bouton } from '../../composants/ui/Bouton.jsx'
import { Badge } from '../../composants/ui/Badge.jsx'
import { Onglets } from '../../composants/ui/Onglets.jsx'
import { Frise } from '../../composants/ui/Frise.jsx'
import { TitreSection } from '../../composants/ui/TitreSection.jsx'
import { Logo } from '../../composants/ui/Logo.jsx'
import { RangeeChiffres } from '../../composants/ui/RangeeChiffres.jsx'
import { CourbeAnimee } from '../../composants/ui/CourbeAnimee.jsx'
import { CarteFlottante } from '../../composants/ui/CarteFlottante.jsx'
import { FondDecoratif } from '../../composants/ui/FondDecoratif.jsx'
import { CarteLien } from '../../composants/ui/CarteLien.jsx'
import { Avatar } from '../../composants/ui/Avatar.jsx'
import { IconeGithub } from '../../composants/ui/IconeGithub.jsx'
import { GROUPES } from '../../contenu/equipe.js'
import { THEME } from '../../theme/couleurs.js'
import { CHIFFRES_HEROS, COMPOSITION_HEROS, SOMMAIRE } from '../../contenu/accueil.js'
import { ETAPES_DEMARCHE } from '../../contenu/demarche.js'
import CAS1 from '../../donnees/cas1.json'
import CAS2 from '../../donnees/cas2.json'
import { CarteTheme } from '../../composants/ui/CarteTheme.jsx'
import { ChampRecherche } from '../../composants/ui/ChampRecherche.jsx'
import { Pastille } from '../../composants/ui/Pastille.jsx'
import { CarteRessource } from '../../composants/ui/CarteRessource.jsx'
import { EtatVide } from '../../composants/ui/EtatVide.jsx'
import { RESSOURCES } from '../../contenu/ressources.js'
import { CarteVideo } from '../../composants/ui/CarteVideo.jsx'
import { FenetreModale } from '../../composants/ui/FenetreModale.jsx'
import { BarreAvancement } from '../../composants/ui/BarreAvancement.jsx'
import { EnTeteEtude } from '../../composants/ui/EnTeteEtude.jsx'
import { PanneauOnglet } from '../../composants/ui/PanneauOnglet.jsx'
import { Encadre } from '../../composants/ui/Encadre.jsx'
import { FriseVerticale } from '../../composants/ui/FriseVerticale.jsx'
import { CarteLabo } from '../../composants/ui/CarteLabo.jsx'
import { CurseurAge } from '../../composants/ui/CurseurAge.jsx'
import { Selecteur } from '../../composants/ui/Selecteur.jsx'
import { GraphiqueVisible } from '../../composants/ui/GraphiqueVisible.jsx'
import { BarresClassees } from '../../composants/ui/BarresClassees.jsx'
import { FigureZoom } from '../../composants/ui/FigureZoom.jsx'
import { EN_TETE_CAS1, CONTEXTE_CAS1, CONCLUSIONS_CAS1, ETAPES_CAS1, LABOS_CAS1, NOMS_POLITIQUES } from '../../contenu/cas1.js'
import { fr } from '../../theme/format.js'
import imgDashboard from '../../assets/img/c1_dashboard.jpg'
import { Lightbulb } from 'lucide-react'

// Page cachée « #composants » : vitrine de chaque composant de base, avec des valeurs
// tirées des deux études de cas. Elle ne fait pas partie du portfolio.

function Bloc({ nom, description, children }) {
  return (
    <section className="border-t border-bordure py-10">
      <h2 className="m-0 text-[26px] font-bold text-nuit">{nom}</h2>
      <p className="mt-1 mb-6 max-w-2xl text-[17px] text-doux">{description}</p>
      {children}
    </section>
  )
}

const ONGLETS = [['contexte', 'Contexte'], ['methode', 'Méthodologie'], ['resultats', 'Résultats'], ['conclusions', 'Conclusions']]

export default function PageComposants() {
  const [rejouer, setRejouer] = useState(0)
  const [onglet, setOnglet] = useState('contexte')
  const [etape, setEtape] = useState(0)
  const wiener = CAS2.metriques.find((m) => m.modele === 'Wiener')
  return (
    <div className="min-h-screen bg-fond font-sans text-texte">
      <div className="mx-auto max-w-[1180px] px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Bouton variante="lien" href="#accueil" icone={ArrowLeft}>Retour au portfolio</Bouton>
          <Bouton variante="secondaire" icone={RotateCcw} onClick={() => setRejouer((k) => k + 1)}>Rejouer les animations</Bouton>
        </div>

        <div key={rejouer}>
          <TitreSection surtitre="Système de design" titre="Les composants du portfolio" motCle="composants" degrade
            intro="Chaque brique de la future refonte, présentée seule. Les valeurs viennent des fichiers de données des deux études de cas." />

          <Bloc nom="Couleurs du thème" description="Bleu nuit pour les titres, bleu roi comme couleur principale, bleu clair pour les fonds de cartes, dégradé d'accent et couleurs d'état.">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {[['bg-nuit', 'Nuit', '#0b1f4d'], ['bg-roi', 'Roi', '#1d4ed8'], ['bg-ciel', 'Ciel', '#eaf1ff'], ['fond-degrade', 'Dégradé', 'roi → indigo'],
                ['bg-fond', 'Fond', '#f6f8fc'], ['bg-bon', 'Bon', '#15803d'], ['bg-surveillance', 'Surveillance', '#c2410c'], ['bg-critique', 'Critique', '#b91c1c']].map(([c, nom, code]) => (
                <div key={nom}>
                  <div className={`h-16 rounded-bloc border border-bordure ${c}`} />
                  <div className="mt-1.5 text-[15px] text-nuit">{nom}</div>
                  <div className="text-[13px] text-doux">{code}</div>
                </div>
              ))}
            </div>
          </Bloc>

          <Bloc nom="TitreSection" description="Petit surtitre, grand titre avec un mot mis en valeur (bleu ou dégradé) et une phrase d'introduction.">
            <div className="grid gap-10 lg:grid-cols-2">
              <TitreSection surtitre="Section 2" titre="Maintenance prédictive des turboréacteurs" motCle="prédictive"
                intro="Mot clé en bleu roi." />
              <TitreSection surtitre="Section 3" titre="Pronostic de défaillance des roulements" motCle="Pronostic" degrade
                intro="Mot clé en dégradé, à garder pour les titres clés." />
            </div>
          </Bloc>

          <Bloc nom="Apparition" description="Les blocs glissent vers le haut quand ils entrent à l'écran, l'un après l'autre. Faites défiler ou cliquez sur « Rejouer les animations ».">
            <Apparition className="grid gap-4 sm:grid-cols-3">
              {['Fiabilité', 'Santé et détection', 'Durée de vie résiduelle'].map((t, i) => (
                <Carte key={t} className="h-full"><div className="text-[15px] text-doux">Bloc {i + 1}</div><div className="text-[20px] text-nuit">{t}</div></Carte>
              ))}
            </Apparition>
          </Bloc>

          <Bloc nom="Compteur" description="Compte jusqu'à sa valeur à l'apparition, au format français.">
            <div className="flex flex-wrap gap-x-12 gap-y-4 text-[40px] font-bold text-nuit tabular-nums">
              <span><Compteur valeur={CAS1.mttf} dec={1} /> <small className="text-lg font-normal text-doux">cycles (MTTF)</small></span>
              <span><Compteur valeur={33727} dec={0} /> <small className="text-lg font-normal text-doux">cycles mesurés</small></span>
            </div>
          </Bloc>

          <Bloc nom="AnneauStat" description="Anneau de progression animé, avec un chiffre ou une icône au centre et un libellé dessous.">
            <div className="flex flex-wrap justify-center gap-10 sm:justify-start">
              <AnneauStat valeur={CAS1.dispo.A * 100} dec={1} libelle="Disponibilité intrinsèque de la flotte (étude 1)" />
              <AnneauStat valeur={CAS2.couverture.moyenne * 100} couleur="surveillance" libelle="Couverture de l'intervalle à 90 % du Wiener (étude 2)" />
              <AnneauStat valeur={64.9} icone={ShieldCheck} couleur="bon" libelle="Baisse du coût avec la règle LSTM : 65 %" />
            </div>
          </Bloc>

          <Bloc nom="CarteStat" description="Icône, grand chiffre, libellé et petite note.">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <CarteStat icone={Timer} valeur={CAS1.mttf} unite="cycles" libelle="MTTF (Weibull 3P)" note="Étude de cas 1" />
              <CarteStat icone={Activity} valeur={CAS1.metrics.lstm.rmse} dec={2} unite="cycles" libelle="RMSE du LSTM" note="Étude de cas 1" />
              <CarteStat icone={Gauge} valeur={CAS2.weibull.beta} dec={2} libelle="Forme de Weibull β" note="Étude de cas 2" />
              <CarteStat icone={Activity} valeur={wiener.rmse_min} unite="min" libelle="RMSE du Wiener" note="Étude de cas 2" />
            </div>
          </Bloc>

          <Bloc nom="Carte" description="Carte blanche arrondie à ombre douce ; variante « verre » (fond flouté) ; effet de survol (légère élévation).">
            <div className="relative overflow-hidden rounded-carte fond-degrade p-5 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-3">
                <Carte><b className="text-nuit">Carte simple</b><p className="mb-0 text-doux">Fond blanc, bordure fine.</p></Carte>
                <Carte verre><b className="text-nuit">Carte en verre</b><p className="mb-0 text-texte">Fond semi-transparent flouté.</p></Carte>
                <Carte survol><b className="text-nuit">Carte au survol</b><p className="mb-0 text-doux">Passez la souris dessus.</p></Carte>
              </div>
            </div>
          </Bloc>

          <Bloc nom="Bouton" description="Principal (bleu plein), secondaire (contour) et lien, avec ou sans icône.">
            <div className="flex flex-wrap items-center gap-3">
              <Bouton iconeApres={ArrowRight}>Voir les résultats</Bouton>
              <Bouton variante="secondaire" icone={Download}>Rapport</Bouton>
              <Bouton variante="lien" iconeApres={ArrowRight}>Lien simple</Bouton>
              <Bouton disabled>Désactivé</Bouton>
            </div>
          </Bloc>

          <Bloc nom="Badge" description="Pastilles d'état, par exemple pour l'état d'un moteur au dernier cycle.">
            <div className="flex flex-wrap gap-3">
              <Badge ton="bon">Normal</Badge>
              <Badge ton="surveillance">Surveillance</Badge>
              <Badge ton="critique">Critique</Badge>
              <Badge ton="neutre">Neutre</Badge>
            </div>
          </Bloc>

          <Bloc nom="Logo" description="Monogramme « SdF » dans un carré arrondi en dégradé bleu, dessiné en SVG.">
            <div className="flex flex-wrap items-end gap-6">
              <Logo taille={34} />
              <Logo taille={56} />
              <Logo taille={88} />
              <span className="flex items-center gap-2.5 text-[19px] font-bold text-nuit"><Logo taille={34} />Portfolio <span className="text-roi">SdF</span> · GMAM 3</span>
            </div>
          </Bloc>

          <Bloc nom="IconeGithub" description="Logo officiel de GitHub en SVG, utilisable comme une icône lucide (taille, couleur du texte).">
            <div className="flex flex-wrap items-center gap-5 text-nuit">
              <IconeGithub size={18} />
              <IconeGithub size={28} className="text-roi" />
              <Bouton variante="secondaire" icone={IconeGithub} href="#composants">Voir sur GitHub</Bouton>
              <Bouton variante="lien" icone={IconeGithub} href="#composants">Dépôt GitHub</Bouton>
            </div>
          </Bloc>

          <Bloc nom="RangeeChiffres" description="Chiffres clés séparés par de fins traits verticaux, avec compteurs animés (deux colonnes sur téléphone).">
            <RangeeChiffres chiffres={CHIFFRES_HEROS} className="max-w-2xl" />
          </Bloc>

          <Bloc nom="CourbeAnimee" description="Petit graphique SVG dont les courbes se dessinent à l'apparition : ici la fiabilité des turboréacteurs (Weibull et Kaplan-Meier).">
            <Carte className="max-w-2xl">
              <CourbeAnimee
                series={[
                  { nom: 'Kaplan-Meier (données)', points: COMPOSITION_HEROS.courbe.kaplanMeier, couleur: THEME.nuit, epaisseur: 1.6, escalier: true, pointille: '4 4' },
                  { nom: 'Weibull à 3 paramètres', points: COMPOSITION_HEROS.courbe.weibull, couleur: THEME.roi, epaisseur: 3 },
                ]}
                domaineX={[0, 400]} ticksX={[0, 100, 200, 300, 400]} ticksY={[0, 0.5, 1]} titreX="âge (cycles)" titreY="R(t)"
                reperes={[{ x: COMPOSITION_HEROS.courbe.mttf, texte: 'MTTF' }]}
              />
            </Carte>
          </Bloc>

          <Bloc nom="CarteFlottante et FondDecoratif" description="Cartes qui apparaissent l'une après l'autre puis flottent de quelques pixels, sur le fond décoratif du héros (taches floues et grille de points).">
            <div className="relative isolate grid gap-4 overflow-hidden rounded-carte border border-bordure p-6 sm:grid-cols-3 sm:p-10">
              <FondDecoratif className="-z-10" />
              {[COMPOSITION_HEROS.mttf, COMPOSITION_HEROS.rmseWiener].map((c, i) => (
                <CarteFlottante key={c.libelle} delai={0.2 + i * 0.4} periode={6 + i}>
                  <Carte className="px-4 py-3"><div className="text-[14px] text-doux">{c.libelle}</div><div className="text-[26px] font-bold text-nuit tabular-nums"><Compteur valeur={c.valeur} dec={c.dec} /> <small className="text-[15px] font-normal text-doux">{c.unite}</small></div></Carte>
                </CarteFlottante>
              ))}
              <CarteFlottante delai={1} periode={8}>
                <Carte className="flex items-center gap-3 px-4 py-3"><AnneauStat valeur={COMPOSITION_HEROS.disponibilite.valeur} dec={2} taille={74} epaisseur={7} /><div className="text-[14px] text-doux">{COMPOSITION_HEROS.disponibilite.libelle}</div></Carte>
              </CarteFlottante>
            </div>
          </Bloc>

          <Bloc nom="CarteLien" description="Grande carte entièrement cliquable : numéro en dégradé, icône, titre, phrase et flèche qui glisse au survol (sommaire de l'accueil).">
            <div className="grid gap-4 md:grid-cols-3">
              {SOMMAIRE.map((s, i) => <CarteLien key={s.href} {...s} icone={[BookOpen, Plane, Cog][i]} />)}
            </div>
          </Bloc>

          <Bloc nom="Avatar" description="Avatar rond à initiales sur le dégradé bleu, pour les cartes de l'équipe.">
            <div className="flex flex-wrap items-center gap-5">
              {GROUPES.flatMap((g) => g.membres).map((m, i) => <Avatar key={m} nom={m} taille={[40, 48, 60, 72, 60][i % 5]} />)}
            </div>
          </Bloc>

          <Bloc nom="CarteTheme" description="Carte de thème sélectionnable (bouton) : icône, titre, accroche et compteur. La carte active a une bordure en dégradé et s'élève ; variante « compacte » sur une ligne.">
            <CartesThemeDemo />
          </Bloc>

          <Bloc nom="ChampRecherche et Pastille" description="Champ de recherche avec loupe, bouton pour effacer, Échap et raccourci « / » ; pastilles de filtre à bascule avec icône et nombre, ou avec la couleur d'une série de graphique.">
            <RechercheDemo />
          </Bloc>

          <Bloc nom="CarteRessource" description="Carte de ressource entièrement cliquable (nouvel onglet) : icône du type, badges du type et du niveau, titre, description et domaine avec une flèche qui glisse au survol.">
            <div className="grid gap-4 md:grid-cols-2">
              {[RESSOURCES[0], RESSOURCES[8]].map((r, i) => (
                <CarteRessource key={r.url} href={r.url} icone={[Globe, Wrench][i]} type={['Site', 'Outil'][i]} niveau={r.niveau} genre={r.genre} titre={r.titre} description={r.d} domaine={r.src} />
              ))}
            </div>
          </Bloc>

          <Bloc nom="EtatVide" description="Message illustré quand une liste est vide, avec une action pour revenir en arrière.">
            <EtatVide titre="Aucune ressource ne correspond" texte="Exemple de message quand la recherche ne donne rien." action="Effacer les filtres" onAction={() => {}} />
          </Bloc>

          <Bloc nom="CarteVideo et FenetreModale" description="Grande carte de vidéo (miniature YouTube ou dégradé de secours, durée, bouton lecture qui grossit au survol) ; un clic ouvre une fenêtre modale fermée par Échap, un clic à l'extérieur ou le bouton, le focus revenant sur la carte.">
            <VideoDemo />
          </Bloc>

          <Bloc nom="BarreAvancement" description="Barre d'avancement en dégradé (rôle progressbar), utilisée par le quiz : la largeur glisse d'une valeur à l'autre.">
            <AvancementDemo />
          </Bloc>

          <Bloc nom="Onglets" description="L'indicateur glisse d'un onglet à l'autre. Au clavier : flèches gauche et droite.">
            <Onglets label="Démonstration des onglets" onglets={ONGLETS} actif={onglet} onChange={setOnglet} />
            <p className="mt-4 text-doux">Onglet actif : <b className="text-nuit">{ONGLETS.find(([c]) => c === onglet)[1]}</b></p>
          </Bloc>

          <Bloc nom="Frise" description="Étapes numérotées reliées par une ligne qui se remplit au fil des étapes.">
            <Carte>
              <Frise label="Étapes de la démarche" etapes={ETAPES_DEMARCHE.map((e) => ({ titre: e.nom }))} actif={etape} onChange={setEtape} />
              <p className="mt-6 mb-0 text-[17px]"><b className="text-nuit">{ETAPES_DEMARCHE[etape].nom}.</b> {ETAPES_DEMARCHE[etape].lecon}</p>
              <div className="mt-4 flex justify-between gap-3">
                <Bouton variante="secondaire" icone={ArrowLeft} disabled={etape === 0} onClick={() => setEtape(etape - 1)}>Précédente</Bouton>
                <Bouton variante="secondaire" iconeApres={ArrowRight} disabled={etape === ETAPES_DEMARCHE.length - 1} onClick={() => setEtape(etape + 1)}>Suivante</Bouton>
              </div>
            </Carte>
          </Bloc>

          <Bloc nom="EnTeteEtude" description="Grand bloc bleu nuit en tête d'une étude : « Réalisée par … », titre, noms, données, pastilles des méthodes et bouton du dépôt GitHub.">
            <EnTeteEtude {...EN_TETE_CAS1} />
          </Bloc>

          <Bloc nom="PanneauOnglet" description="Contenu d'onglet qui s'efface et glisse en place à chaque changement ; relié à son onglet pour les lecteurs d'écran.">
            <PanneauDemo />
          </Bloc>

          <Bloc nom="Encadre" description="Encadré mis en valeur, bleu (problématique) ou vert (perspectives).">
            <div className="grid gap-4 md:grid-cols-2">
              <Encadre titre="Problématique" icone={Lightbulb}>{CONTEXTE_CAS1.problematique}</Encadre>
              <Encadre ton="vert" titre="Perspectives">{CONCLUSIONS_CAS1.perspectives}</Encadre>
            </div>
          </Bloc>

          <Bloc nom="FriseVerticale" description="Étapes reliées par une ligne verticale ; chaque étape se déplie au clic avec une animation de hauteur.">
            <FriseVerticale etapes={ETAPES_CAS1.slice(0, 3).map((e, i) => ({ ...e, icone: [Activity, Wrench, Gauge][i] }))} className="max-w-3xl" />
          </Bloc>

          <Bloc nom="CarteLabo, CurseurAge, Selecteur et GraphiqueVisible" description="Carte de laboratoire (icône, titre, consigne, commandes) ; curseur à piste en dégradé ; liste de choix restylée ; zone de graphique montée seulement à l'entrée dans l'écran.">
            <LaboDemo />
          </Bloc>

          <Bloc nom="BarresClassees" description="Barres horizontales classées en dégradé bleu, qui glissent à leur nouvelle place quand l'ordre change.">
            <BarresDemo />
          </Bloc>

          <Bloc nom="FigureZoom" description="Figure agrandissable au clic dans une fenêtre modale.">
            <div className="max-w-xl"><FigureZoom src={imgDashboard} alt={LABOS_CAS1.figure.alt} legende={LABOS_CAS1.figure.legende} /></div>
          </Bloc>
        </div>
      </div>
    </div>
  )
}

// Démonstration de CarteTheme : un clic change la carte active
function CartesThemeDemo() {
  const [actif, setActif] = useState('a')
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <CarteTheme icone={SearchCheck} titre="Analyse des risques" accroche="Carte de thème, état actif au clic." nombre={14} actif={actif === 'a'} onClick={() => setActif('a')} />
      <CarteTheme icone={HeartHandshake} titre="Fiabilité humaine" accroche="Même carte, état inactif." nombre={11} actif={actif === 'b'} onClick={() => setActif('b')} />
      <CarteTheme compacte className="md:col-span-2" icone={LayoutGrid} titre="Tous les thèmes" accroche="Variante compacte, sur une ligne." nombre={36} actif={actif === 'c'} onClick={() => setActif('c')} />
    </div>
  )
}

// Démonstration de ChampRecherche et Pastille (le raccourci « / » est réservé à la vraie section)
function RechercheDemo() {
  const [q, setQ] = useState('')
  const [actifs, setActifs] = useState(new Set(['site', 'video']))
  const basculer = (k) => setActifs((s) => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n })
  return (
    <div className="max-w-2xl">
      <ChampRecherche valeur={q} onChange={setQ} raccourci={false} label="Champ de démonstration" placeholder="Tapez un mot, puis Échap pour effacer" />
      <div className="mt-4 flex flex-wrap gap-2">
        {[['site', 'Sites et liens', Globe, 12], ['video', 'Vidéos', CirclePlay, 6], ['logiciel', 'Logiciels et outils', Wrench, 9]].map(([k, nom, Icone, n]) => (
          <Pastille key={k} icone={Icone} nombre={n} actif={actifs.has(k)} onClick={() => basculer(k)}>{nom}</Pastille>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {[['Wiener', THEME.roi], ['LSTM', '#db2777']].map(([nom, c]) => (
          <Pastille key={nom} couleur={c} actif={actifs.has(nom)} onClick={() => basculer(nom)}>{nom}</Pastille>
        ))}
      </div>
    </div>
  )
}

// Démonstration de CarteVideo et FenetreModale (la seconde carte montre le dégradé de secours)
function VideoDemo() {
  const [ouverte, setOuverte] = useState(false)
  const video = RESSOURCES.find((r) => r.ty === 'video')
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <CarteVideo id={video.id} titre={video.titre} description={video.d} duree={video.duree} niveau={video.niveau} onClick={() => setOuverte(true)} />
      <CarteVideo id="miniature-absente" titre="Miniature indisponible" description="Si la miniature ne charge pas, la carte garde un fond en dégradé bleu." onClick={() => setOuverte(true)} />
      <FenetreModale ouverte={ouverte} onFermer={() => setOuverte(false)} titre="Fenêtre modale de démonstration"
        pied={<><span className="text-[15px] text-doux">Échap, clic à l'extérieur ou bouton pour fermer</span><Bouton variante="secondaire" onClick={() => setOuverte(false)}>Fermer</Bouton></>}>
        <p className="m-0 p-6 text-[17px] leading-relaxed text-texte">Dans la section Ressources, cette fenêtre affiche la vidéo YouTube (youtube-nocookie) en lecture automatique.</p>
      </FenetreModale>
    </div>
  )
}

// Démonstration de BarreAvancement
function AvancementDemo() {
  const [n, setN] = useState(2)
  return (
    <div className="max-w-xl">
      <div className="mb-2 text-[16px] text-doux">Question {n} sur 5</div>
      <BarreAvancement valeur={n} max={5} label={`${n} sur 5`} />
      <div className="mt-4 flex gap-3">
        <Bouton variante="secondaire" icone={ArrowLeft} onClick={() => setN((k) => Math.max(0, k - 1))}>Moins</Bouton>
        <Bouton variante="secondaire" iconeApres={ArrowRight} onClick={() => setN((k) => Math.min(5, k + 1))}>Plus</Bouton>
      </div>
    </div>
  )
}

// Démonstration de PanneauOnglet avec Onglets
function PanneauDemo() {
  const [o, setO] = useState(ONGLETS[0][0])
  return (
    <Carte>
      <Onglets label="Démonstration du panneau" idBase="demo-panneau" onglets={ONGLETS} actif={o} onChange={setO} />
      <PanneauOnglet cle={o} idBase="demo-panneau" className="mt-5">
        <p className="m-0 text-[17px]">Contenu de l'onglet « {ONGLETS.find(([c]) => c === o)[1]} ».</p>
      </PanneauOnglet>
    </Carte>
  )
}

// Démonstration de CarteLabo, CurseurAge, Selecteur et GraphiqueVisible
function LaboDemo() {
  const [t, setT] = useState(LABOS_CAS1.fiabilite.curseur.defaut)
  const [m, setM] = useState(LABOS_CAS1.rul.moteurDefaut)
  return (
    <CarteLabo icone={Activity} titre="Laboratoire de démonstration" consigne="Une phrase qui explique quoi faire."
      commandes={<Selecteur label="Moteur" valeur={m} onChange={setM} options={CAS1.table.map((r) => [String(r.unit), `Moteur ${r.unit} · ${r.state}`])} className="w-56" />}>
      <CurseurAge libelle="Âge du moteur" unite="cycles" valeur={t} onChange={setT} min={LABOS_CAS1.fiabilite.curseur.min} max={LABOS_CAS1.fiabilite.curseur.max} className="max-w-xl" />
      <GraphiqueVisible label="Zone de graphique" hauteur={120} hauteurMobile={100} className="mt-4">
        <div className="grid size-full place-items-center rounded-bloc bg-ciel text-roi">Moteur {m}, {t} cycles</div>
      </GraphiqueVisible>
    </CarteLabo>
  )
}

// Démonstration de BarresClassees : coût des politiques selon le rapport Cc / Cp
function BarresDemo() {
  const [k, setK] = useState(0)
  const row = CAS1.rapports[k]
  const lignes = Object.keys(NOMS_POLITIQUES).map((p) => ({ cle: p, nom: NOMS_POLITIQUES[p], valeur: row[p], ton: p === 'lstm' ? 'fort' : undefined })).sort((a, b) => a.valeur - b.valeur)
  return (
    <Carte>
      <div className="mb-4 flex flex-wrap gap-2">
        {CAS1.rapports.map((r, i) => <Pastille key={r.rapport} actif={i === k} onClick={() => setK(i)}>{fr(r.rapport, r.rapport % 1 ? 1 : 0)}</Pastille>)}
      </div>
      <BarresClassees lignes={lignes} label="Coût des politiques" />
    </Carte>
  )
}
