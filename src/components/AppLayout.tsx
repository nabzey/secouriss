import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Home, BookOpen, MapPin, Settings, Phone } from "lucide-react";

const navItems = [
  { path: "/", icon: Home, label: "Accueil" },
  { path: "/guides", icon: BookOpen, label: "Guides" },
  { path: "/sos", icon: Phone, label: "SOS" },
  { path: "/carte", icon: MapPin, label: "Carte" },
  { path: "/parametres", icon: Settings, label: "Réglages" },
];

const AppLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-background relative">
      <main className="flex-1 pb-20 overflow-y-auto">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-card border-t border-border z-50">
        <div className="flex items-center justify-around py-2 px-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const isSOS = item.path === "/sos";

            if (isSOS) {
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className="flex flex-col items-center justify-center -mt-6"
                >
                  <div className="w-14 h-14 rounded-full bg-sos flex items-center justify-center shadow-lg">
                    <Phone className="w-6 h-6 text-sos-foreground" />
                  </div>
                  <span className="text-[10px] mt-1 font-semibold text-sos">
                    {item.label}
                  </span>
                </button>
              );
            }

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center justify-center py-1 px-2"
              >
                <item.icon
                  className={`w-5 h-5 ${isActive ? "text-nav-active" : "text-nav-inactive"}`}
                />
                <span
                  className={`text-[10px] mt-1 font-medium ${isActive ? "text-nav-active" : "text-nav-inactive"}`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default AppLayout;
