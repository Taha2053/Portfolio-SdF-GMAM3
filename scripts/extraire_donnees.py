"""Extrait des deux projets les données affichées par le portfolio.

Le portfolio ne recalcule rien : il lit les résultats déjà produits par chaque
étude de cas et les réduit à ce que les graphiques interactifs utilisent.

Usage (depuis la racine du portfolio) :
    python scripts/extraire_donnees.py CHEMIN/Projet-SDF CHEMIN/Comparative_Study_of_Bearing_Failure_Prognostic_Methods

Écrit src/donnees/cas1.json (turboréacteurs) et src/donnees/cas2.json (roulements),
puis il suffit de relancer « npm run build ».
"""
import json
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[1]
SORTIE = RACINE / "src" / "donnees"


def lire(p):
    return json.loads(Path(p).read_text(encoding="utf-8"))


def sous_echantillon(n, max_points=120):
    """Indices réguliers, avec toujours le dernier point."""
    pas = max(1, n // max_points)
    idx = list(range(0, n, pas))
    if idx[-1] != n - 1:
        idx.append(n - 1)
    return idx


def cas1(depot):
    r = Path(depot) / "backend" / "results"
    fm, ru, de, en = lire(r / "fmds.json"), lire(r / "rul.json"), lire(r / "decision.json"), lire(r / "engines.json")
    fi = fm["fiabilite"]
    moteurs = {}
    for k, v in en.items():
        s = [p for i, p in enumerate(v["series"]) if i % 2 == 0 or i == len(v["series"]) - 1]
        moteurs[k] = {"fin": v["true_end"], "dernier": v["last_cycle"],
                      "s": [[p["c"], p["true"], p.get("lstm"), p.get("deg"), p["hi"]] for p in s]}
    return {
        "km": [{"t": p["t"], "R": p["R"], "lo": p["lo"], "hi": p["hi"]} for p in fi["km"]],
        "courbes": [{"t": p["t"], "w3": p["R_w3"], "w2": p["R_w2"]} for p in fi["curves"]],
        "w3": fi["w3"], "ic": fi["ic_bootstrap"], "mttf": fi["mttf"],
        "preventif": {k: fm["preventif"][k] for k in ["T_opt", "saving_pct", "cost_opt", "cost_rtf"]},
        "prevCourbe": [{"T": p["T"], "cout": p["cost"]} for p in fm["preventif"]["curve"]],
        "dispo": {k: v for k, v in fm["disponibilite"].items() if not isinstance(v, list)},
        "rapports": de["couts_selon_rapport"],
        "politiques": [{k: p[k] for k in ["politique", "nom", "interventions", "defaillances", "inutiles",
                                          "vie_sacrifiee", "cout", "cout_ic", "gain_vs_corrective"]} for p in de["politiques"]],
        "metrics": ru["metrics"], "table": ru["table"], "moteurs": moteurs,
    }


def cas2(depot):
    r = Path(depot) / "results"
    fr, co, mk, fb = lire(r / "rul.json"), lire(r / "complements.json"), lire(r / "maintenance_kpi.json"), lire(r / "fiabilite.json")
    courbes = {}
    for b, c in fr["courbes"].items():
        idx = sous_echantillon(len(c["temps_min"]))
        courbes[b] = {"fpt": c["fpt_min"], "t": [c["temps_min"][i] for i in idx], "vrai": [c["vrai_min"][i] for i in idx],
                      "pred": {m: [c["predictions"][m][i] for i in idx] for m in c["predictions"]},
                      "bas": [c["wiener_bas"][i] for i in idx], "haut": [c["wiener_haut"][i] for i in idx]}
    return {
        "km": fb["kaplan_meier"], "weibull": fb["weibull"], "metriques": fr["metriques"], "courbes": courbes,
        "economie": co["economie"]["strategies"], "tEtoile": co["economie"]["t_etoile_min"],
        "sensRapport": co["economie"]["sensibilite_rapport_couts"],
        "parc": mk["strategies"], "inspection": mk["inspection_conditionnelle"], "couverture": fr["couverture_wiener_90"],
    }


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    SORTIE.mkdir(parents=True, exist_ok=True)
    for nom, donnees in (("cas1.json", cas1(sys.argv[1])), ("cas2.json", cas2(sys.argv[2]))):
        (SORTIE / nom).write_text(json.dumps(donnees, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        print(f"{nom} écrit ({(SORTIE / nom).stat().st_size // 1024} Ko)")
