import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Phone, AlertTriangle, CheckCircle, XCircle } from "lucide-react";

interface GuideData {
  title: string;
  symptoms: string[];
  steps: string[];
  errors: string[];
}

const guidesData: Record<string, GuideData> = {
  "saignement": {
    title: "Saignement grave",
    symptoms: ["Sang qui coule abondamment", "La victime est pâle", "Pouls rapide", "Sensation de faiblesse"],
    steps: [
      "Allongez la victime",
      "Appuyez fortement sur la plaie avec un tissu propre",
      "Maintenez la pression sans relâcher",
      "Si le sang traverse, ajoutez un autre tissu par-dessus",
      "Appelez les secours (15 ou 112)",
      "Surveillez l'état de conscience"
    ],
    errors: ["Ne retirez pas le tissu imbibé de sang", "Ne faites pas de garrot sans formation", "Ne donnez pas à boire"]
  },
  "brulure": {
    title: "Brûlure",
    symptoms: ["Rougeur de la peau", "Cloques", "Douleur intense", "Peau blanchâtre (brûlure grave)"],
    steps: [
      "Refroidissez la brûlure sous l'eau tiède (15-20°C) pendant 15 min",
      "Retirez les vêtements non collés à la peau",
      "Ne percez pas les cloques",
      "Couvrez avec un pansement stérile",
      "Appelez les secours si la brûlure est étendue"
    ],
    errors: ["Ne mettez pas de glace directement", "N'appliquez pas de beurre ou dentifrice", "Ne percez pas les cloques"]
  },
  "arret-cardiaque": {
    title: "Arrêt cardiaque",
    symptoms: ["La personne ne répond pas", "Elle ne respire pas ou respire anormalement", "Absence de pouls"],
    steps: [
      "Vérifiez la conscience : secouez légèrement et parlez fort",
      "Appelez le 15 ou le 112 immédiatement",
      "Placez la victime sur le dos sur une surface dure",
      "Commencez le massage cardiaque : 30 compressions thoraciques",
      "Alternez avec 2 insufflations si vous êtes formé",
      "Continuez jusqu'à l'arrivée des secours",
      "Utilisez un défibrillateur (DAE) si disponible"
    ],
    errors: ["N'attendez pas pour agir", "Ne faites pas de compressions trop faibles", "N'arrêtez pas le massage"]
  },
  "malaise": {
    title: "Malaise",
    symptoms: ["Étourdissement", "Sueurs froides", "Pâleur", "Nausées", "Perte de connaissance"],
    steps: [
      "Allongez la personne et surélevez ses jambes",
      "Desserrez les vêtements serrés",
      "Aérez la pièce",
      "Si la personne est consciente, rassurez-la",
      "Si elle perd connaissance, mettez-la en PLS",
      "Appelez le 15 si le malaise persiste"
    ],
    errors: ["Ne forcez pas la personne à se lever", "Ne donnez pas à manger ou boire", "Ne laissez pas la personne seule"]
  },
  "fracture": {
    title: "Fracture",
    symptoms: ["Douleur vive", "Gonflement", "Déformation visible", "Impossibilité de bouger le membre"],
    steps: [
      "Ne déplacez pas la victime sauf danger immédiat",
      "Immobilisez le membre dans la position trouvée",
      "Appliquez de la glace enveloppée dans un tissu",
      "Appelez les secours",
      "Surveillez la circulation (couleur, chaleur du membre)"
    ],
    errors: ["Ne tentez pas de remettre l'os en place", "Ne forcez pas le mouvement du membre", "Ne massez pas la zone fracturée"]
  },
  "morsure": {
    title: "Morsure / Piqûre",
    symptoms: ["Douleur locale", "Rougeur et gonflement", "Marques de morsure", "Réaction allergique possible"],
    steps: [
      "Nettoyez la plaie à l'eau et au savon",
      "Désinfectez avec un antiseptique",
      "Appliquez un pansement propre",
      "Surveillez les signes d'infection ou d'allergie",
      "En cas de morsure de serpent : immobilisez le membre",
      "Appelez les secours si réaction allergique"
    ],
    errors: ["Ne sucez pas la plaie", "Ne faites pas de garrot", "N'appliquez pas de glace directement"]
  },
  "etouffement": {
    title: "Étouffement",
    symptoms: ["La personne porte les mains à sa gorge", "Impossibilité de parler", "Visage qui rougit puis bleuit", "Toux inefficace"],
    steps: [
      "Encouragez la personne à tousser si elle le peut",
      "Donnez 5 tapes fermes dans le dos entre les omoplates",
      "Si inefficace : 5 compressions abdominales (manœuvre de Heimlich)",
      "Alternez tapes dans le dos et compressions",
      "Si la personne perd connaissance : allongez-la et commencez la RCP",
      "Appelez le 15 ou 112"
    ],
    errors: ["Ne donnez pas à boire", "Ne mettez pas les doigts dans la bouche", "N'attendez pas si la toux est inefficace"]
  },
  "electrocution": {
    title: "Électrocution",
    symptoms: ["Brûlures aux points de contact", "Perte de connaissance", "Arrêt cardiaque possible", "Tétanisation musculaire"],
    steps: [
      "Coupez le courant avant de toucher la victime",
      "N'approchez pas si haute tension",
      "Appelez les secours immédiatement",
      "Si arrêt cardiaque : commencez la RCP",
      "Traitez les brûlures visibles",
      "Surveillez l'état de conscience"
    ],
    errors: ["Ne touchez pas la victime si le courant n'est pas coupé", "N'utilisez pas d'eau sur une source électrique", "Ne sous-estimez pas les blessures internes"]
  }
};

const GuideDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const guide = id ? guidesData[id] : null;

  if (!guide) {
    return (
      <div className="px-4 pt-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">Retour</span>
        </button>
        <p className="text-foreground">Guide non trouvé</p>
      </div>
    );
  }

  return (
    <div className="px-4 pt-6 pb-4">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm">Retour</span>
      </button>

      <h1 className="text-2xl font-bold text-foreground mb-6">{guide.title}</h1>

      {/* Symptoms */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-5 h-5 text-[hsl(var(--emergency-orange))]" />
          <h2 className="text-base font-semibold text-foreground">Symptômes</h2>
        </div>
        <div className="space-y-2">
          {guide.symptoms.map((s, i) => (
            <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-[hsl(var(--emergency-orange))]/5">
              <span className="text-xs text-[hsl(var(--emergency-orange))] mt-0.5">●</span>
              <span className="text-sm text-foreground">{s}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle className="w-5 h-5 text-[hsl(var(--emergency-green))]" />
          <h2 className="text-base font-semibold text-foreground">Étapes à suivre</h2>
        </div>
        <div className="space-y-2">
          {guide.steps.map((s, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-[hsl(var(--emergency-green))]/5">
              <span className="w-6 h-6 rounded-full bg-[hsl(var(--emergency-green))]/20 text-[hsl(var(--emergency-green))] flex items-center justify-center text-xs font-bold flex-shrink-0">
                {i + 1}
              </span>
              <span className="text-sm text-foreground">{s}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Errors */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <XCircle className="w-5 h-5 text-sos" />
          <h2 className="text-base font-semibold text-foreground">Erreurs à éviter</h2>
        </div>
        <div className="space-y-2">
          {guide.errors.map((e, i) => (
            <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-sos/5">
              <XCircle className="w-4 h-4 text-sos mt-0.5 flex-shrink-0" />
              <span className="text-sm text-foreground">{e}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Call Button */}
      <button
        onClick={() => navigate("/sos")}
        className="w-full py-4 rounded-xl bg-sos text-sos-foreground font-bold text-base flex items-center justify-center gap-2 shadow-lg"
      >
        <Phone className="w-5 h-5" />
        Appeler les urgences
      </button>
    </div>
  );
};

export default GuideDetailPage;
