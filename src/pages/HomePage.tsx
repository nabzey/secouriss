import { useNavigate } from "react-router-dom";
import { Phone, Droplets, Flame, Heart, Brain, Bone, Bug, Zap, Baby, AlertTriangle } from "lucide-react";

const emergencyCategories = [
  { id: "saignement", label: "Saignement", icon: Droplets, color: "bg-sos/10 text-sos" },
  { id: "brulure", label: "Brûlure", icon: Flame, color: "bg-[hsl(var(--emergency-orange))]/10 text-[hsl(var(--emergency-orange))]" },
  { id: "arret-cardiaque", label: "Arrêt cardiaque", icon: Heart, color: "bg-sos/10 text-sos" },
  { id: "malaise", label: "Malaise", icon: Brain, color: "bg-[hsl(var(--emergency-purple))]/10 text-[hsl(var(--emergency-purple))]" },
  { id: "fracture", label: "Fracture", icon: Bone, color: "bg-[hsl(var(--emergency-blue))]/10 text-[hsl(var(--emergency-blue))]" },
  { id: "morsure", label: "Morsure / Piqûre", icon: Bug, color: "bg-[hsl(var(--emergency-green))]/10 text-[hsl(var(--emergency-green))]" },
  { id: "etouffement", label: "Étouffement", icon: AlertTriangle, color: "bg-[hsl(var(--emergency-yellow))]/10 text-[hsl(var(--emergency-yellow))]" },
  { id: "electrocution", label: "Électrocution", icon: Zap, color: "bg-[hsl(var(--emergency-teal))]/10 text-[hsl(var(--emergency-teal))]" },
];

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="px-4 pt-6 pb-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Premiers Secours</h1>
        <p className="text-sm text-muted-foreground mt-1">Réagissez vite, sauvez des vies</p>
      </div>

      {/* SOS Button */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          {/* Pulse rings */}
          <div className="absolute inset-0 rounded-full bg-sos/20 sos-ring" />
          <div className="absolute inset-0 rounded-full bg-sos/10 sos-ring" style={{ animationDelay: "0.5s" }} />
          <button
            onClick={() => navigate("/sos")}
            className="relative w-32 h-32 rounded-full bg-sos text-sos-foreground flex flex-col items-center justify-center sos-pulse shadow-xl z-10"
          >
            <Phone className="w-10 h-10 mb-1" />
            <span className="text-xl font-black tracking-wide">SOS</span>
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground mb-6">
        Appuyez pour appeler les urgences
      </p>

      {/* Emergency Categories */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-foreground mb-3">Urgences</h2>
        <div className="grid grid-cols-2 gap-3">
          {emergencyCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/guides/${cat.id}`)}
              className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:shadow-md transition-shadow text-left"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${cat.color}`}>
                <cat.icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-foreground">{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 p-3 rounded-lg bg-muted">
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          ⚠️ Cette application ne remplace pas un professionnel de santé. En cas d'urgence, appelez immédiatement les secours. Sources : Croix-Rouge, OMS.
        </p>
      </div>
    </div>
  );
};

export default HomePage;
