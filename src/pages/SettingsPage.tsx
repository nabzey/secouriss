import { useState, useEffect } from "react";
import { Globe, Bell, Info, Shield, ChevronRight, Check, ArrowLeft } from "lucide-react";

type SettingsView = "main" | "language" | "about";

const languages = [
  { code: "fr", label: "Français" },
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
  { code: "es", label: "Español" },
];

const SettingsPage = () => {
  const [view, setView] = useState<SettingsView>("main");
  const [language, setLanguage] = useState(() => localStorage.getItem("app-language") || "fr");
  const [notifications, setNotifications] = useState(() => localStorage.getItem("app-notifications") !== "false");
  const [offlineMode, setOfflineMode] = useState(() => localStorage.getItem("app-offline") !== "false");

  useEffect(() => {
    localStorage.setItem("app-language", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("app-notifications", String(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("app-offline", String(offlineMode));
  }, [offlineMode]);

  const langLabel = languages.find((l) => l.code === language)?.label || "Français";

  if (view === "language") {
    return (
      <div className="px-4 pt-6 pb-4">
        <button onClick={() => setView("main")} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">Retour</span>
        </button>
        <h1 className="text-2xl font-bold text-foreground mb-6">Langue</h1>
        <div className="space-y-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => { setLanguage(lang.code); setView("main"); }}
              className={`flex items-center justify-between w-full p-4 rounded-xl border transition-shadow ${
                language === lang.code
                  ? "bg-sos/5 border-sos"
                  : "bg-card border-border hover:shadow-md"
              }`}
            >
              <span className="text-sm font-medium text-foreground">{lang.label}</span>
              {language === lang.code && <Check className="w-5 h-5 text-sos" />}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (view === "about") {
    return (
      <div className="px-4 pt-6 pb-4">
        <button onClick={() => setView("main")} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">Retour</span>
        </button>
        <h1 className="text-2xl font-bold text-foreground mb-6">À propos</h1>
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-card border border-border">
            <h3 className="text-sm font-semibold text-foreground mb-1">Premiers Secours</h3>
            <p className="text-xs text-muted-foreground">Version 1.0.0</p>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border">
            <h3 className="text-sm font-semibold text-foreground mb-2">Description</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Application mobile d'assistance aux premiers secours destinée au grand public. 
              Aide toute personne à réagir rapidement face à une urgence et appliquer les gestes 
              de premiers secours correctement.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border">
            <h3 className="text-sm font-semibold text-foreground mb-2">Sources médicales</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Les informations sont basées sur les recommandations de la Croix-Rouge internationale 
              et de l'Organisation Mondiale de la Santé (OMS).
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-6 pb-4">
      <h1 className="text-2xl font-bold text-foreground mb-1">Réglages</h1>
      <p className="text-sm text-muted-foreground mb-6">Paramètres de l'application</p>

      <div className="space-y-3">
        {/* Language */}
        <button
          onClick={() => setView("language")}
          className="flex items-center gap-4 w-full p-4 rounded-xl bg-card border border-border hover:shadow-md transition-shadow"
        >
          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
            <Globe className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-sm font-semibold text-foreground">Langue</h3>
            <p className="text-xs text-muted-foreground">{langLabel}</p>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>

        {/* Notifications toggle */}
        <button
          onClick={() => setNotifications(!notifications)}
          className="flex items-center gap-4 w-full p-4 rounded-xl bg-card border border-border hover:shadow-md transition-shadow"
        >
          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
            <Bell className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
            <p className="text-xs text-muted-foreground">{notifications ? "Activées" : "Désactivées"}</p>
          </div>
          <div className={`w-11 h-6 rounded-full relative transition-colors ${notifications ? "bg-sos" : "bg-muted"}`}>
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-card shadow transition-transform ${notifications ? "translate-x-5" : "translate-x-0.5"}`} />
          </div>
        </button>

        {/* Offline toggle */}
        <button
          onClick={() => setOfflineMode(!offlineMode)}
          className="flex items-center gap-4 w-full p-4 rounded-xl bg-card border border-border hover:shadow-md transition-shadow"
        >
          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
            <Shield className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-sm font-semibold text-foreground">Mode hors ligne</h3>
            <p className="text-xs text-muted-foreground">{offlineMode ? "Activé" : "Désactivé"}</p>
          </div>
          <div className={`w-11 h-6 rounded-full relative transition-colors ${offlineMode ? "bg-sos" : "bg-muted"}`}>
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-card shadow transition-transform ${offlineMode ? "translate-x-5" : "translate-x-0.5"}`} />
          </div>
        </button>

        {/* About */}
        <button
          onClick={() => setView("about")}
          className="flex items-center gap-4 w-full p-4 rounded-xl bg-card border border-border hover:shadow-md transition-shadow"
        >
          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
            <Info className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-sm font-semibold text-foreground">À propos</h3>
            <p className="text-xs text-muted-foreground">v1.0.0</p>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      <div className="mt-8 p-4 rounded-xl bg-muted">
        <h3 className="text-sm font-semibold text-foreground mb-2">Mentions légales</h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Cette application est un outil d'aide aux premiers secours et ne remplace en aucun cas l'avis d'un professionnel de santé. Les informations fournies sont basées sur les recommandations de la Croix-Rouge et de l'OMS. En cas d'urgence, appelez toujours les services de secours.
        </p>
      </div>
    </div>
  );
};

export default SettingsPage;
