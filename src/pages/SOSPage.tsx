import { Phone, MapPin, AlertTriangle } from "lucide-react";

// Numéros d'urgence au Sénégal
const emergencyNumbers = [
  { number: "18", label: "Pompiers", desc: "Incendie et secours" },
  { number: "17", label: "Police", desc: "Police secours" },
  { number: "15", label: "SAMU", desc: "Urgences médicales" },
  { number: "8000", label: "Ambulance", desc: "Service d'ambulance rapide" },
  { number: "117", label: "Gendarmerie", desc: "Gendarmerie nationale" },
];

const SOSPage = () => {
  const handleCall = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  return (
    <div className="px-4 pt-6 pb-4">
      <h1 className="text-2xl font-bold text-foreground mb-1">Appel d'urgence</h1>
      <p className="text-sm text-muted-foreground mb-6">Contactez les secours immédiatement</p>

      {/* Main SOS */}
      <button
        onClick={() => handleCall("17")}
        className="w-full py-6 rounded-2xl bg-sos text-sos-foreground flex flex-col items-center justify-center gap-2 shadow-xl mb-6 sos-pulse"
      >
        <Phone className="w-10 h-10" />
        <span className="text-3xl font-black">17</span>
        <span className="text-sm font-medium opacity-90">Police</span>
      </button>

      {/* Number list */}
      <div className="space-y-3 mb-6">
        {emergencyNumbers.map((item) => (
          <button
            key={item.number}
            onClick={() => handleCall(item.number)}
            className="flex items-center gap-4 w-full p-4 rounded-xl bg-card border border-border hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-sos/10 flex items-center justify-center">
              <Phone className="w-5 h-5 text-sos" />
            </div>
            <div className="flex-1 text-left">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-foreground">{item.number}</span>
                <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{item.label}</span>
              </div>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          </button>
        ))}
      </div>

      {/* GPS info */}
      <div className="p-4 rounded-xl bg-muted">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Position GPS</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Lorsque vous appelez, communiquez votre position aux secours. Activez votre GPS pour faciliter la localisation.
        </p>
      </div>

      <div className="mt-4 p-3 rounded-lg bg-muted">
        <div className="flex gap-2">
          <AlertTriangle className="w-4 h-4 text-[hsl(var(--emergency-orange))] flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-muted-foreground">
            Cette application ne remplace pas un professionnel de santé. Appelez toujours les secours en cas de doute.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SOSPage;
