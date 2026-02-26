import { useNavigate } from "react-router-dom";
import { Droplets, Flame, Heart, Brain, Bone, Bug, Zap, AlertTriangle, ChevronRight } from "lucide-react";

const guides = [
  { id: "saignement", label: "Saignement grave", icon: Droplets, desc: "Hémorragie externe", color: "bg-sos/10 text-sos" },
  { id: "brulure", label: "Brûlure", icon: Flame, desc: "Thermique ou chimique", color: "bg-[hsl(var(--emergency-orange))]/10 text-[hsl(var(--emergency-orange))]" },
  { id: "arret-cardiaque", label: "Arrêt cardiaque", icon: Heart, desc: "Réanimation cardio-pulmonaire", color: "bg-sos/10 text-sos" },
  { id: "malaise", label: "Malaise", icon: Brain, desc: "Perte de connaissance, AVC", color: "bg-[hsl(var(--emergency-purple))]/10 text-[hsl(var(--emergency-purple))]" },
  { id: "fracture", label: "Fracture", icon: Bone, desc: "Os cassé ou luxation", color: "bg-[hsl(var(--emergency-blue))]/10 text-[hsl(var(--emergency-blue))]" },
  { id: "morsure", label: "Morsure / Piqûre", icon: Bug, desc: "Animal ou insecte", color: "bg-[hsl(var(--emergency-green))]/10 text-[hsl(var(--emergency-green))]" },
  { id: "etouffement", label: "Étouffement", icon: AlertTriangle, desc: "Obstruction des voies", color: "bg-[hsl(var(--emergency-yellow))]/10 text-[hsl(var(--emergency-yellow))]" },
  { id: "electrocution", label: "Électrocution", icon: Zap, desc: "Choc électrique", color: "bg-[hsl(var(--emergency-teal))]/10 text-[hsl(var(--emergency-teal))]" },
];

const GuidesPage = () => {
  const navigate = useNavigate();

  return (
    <div className="px-4 pt-6 pb-4">
      <h1 className="text-2xl font-bold text-foreground mb-1">Guides</h1>
      <p className="text-sm text-muted-foreground mb-6">Gestes de premiers secours</p>

      <div className="space-y-3">
        {guides.map((guide) => (
          <button
            key={guide.id}
            onClick={() => navigate(`/guides/${guide.id}`)}
            className="flex items-center gap-4 w-full p-4 rounded-xl bg-card border border-border hover:shadow-md transition-shadow text-left"
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${guide.color}`}>
              <guide.icon className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-foreground">{guide.label}</h3>
              <p className="text-xs text-muted-foreground">{guide.desc}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default GuidesPage;
