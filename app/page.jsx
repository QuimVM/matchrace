"use client";
import { useState } from "react";

// Helper: estrellas (rating)
function StarRating({ value = 0, size = 16 }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <svg
        key={i}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={i <= Math.round(value) ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        className={i <= Math.round(value) ? "text-yellow-400" : "text-white/40"}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.169c.969 0 1.371 1.24.588 1.81l-3.374 2.455a1 1 0 00-.364 1.118l1.287 3.96c.3.921-.755 1.688-1.54 1.118l-3.374-2.455a1 1 0 00-1.176 0l-3.374 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.055 9.387c-.783-.57-.38-1.81.588-1.81h4.17a1 1 0 00.95-.69l1.286-3.96z"
        />
      </svg>
    );
  }
  return <div className="flex items-center gap-1">{stars}</div>;
}

export default function Home() {
  const [view, setView] = useState("inicio");
  const [region, setRegion] = useState("");

  const regatistas = [
    { id: 1, nombre: "Laura Martínez", experiencia: "10 años en regatas de crucero", rating: 4.5, region: "Mallorca" },
    { id: 2, nombre: "Javier Pérez", experiencia: "5 años en competiciones amateur", rating: 4.0, region: "Ibiza" },
    { id: 3, nombre: "Sofia Gómez", experiencia: "Tripulante profesional", rating: 5, region: "Mallorca" },
  ];

  const armadores = [
    { id: 1, nombre: "Armador Juan", barco: "Marlin II", regatas: ["Palma 2025", "Ibiza Cup"], region: "Mallorca" },
    { id: 2, nombre: "Armador Marta", barco: "AquaDream", regatas: ["Barcelona Trophy"], region: "Barcelona" },
  ];

  const clubes = [
    { id: 1, nombre: "Club Náutico Palma", descripcion: "Promueve regatas locales y formación de tripulaciones.", region: "Mallorca" },
    { id: 2, nombre: "Club de Vela Ibiza", descripcion: "Organiza eventos y regatas en Ibiza.", region: "Ibiza" },
  ];

  const eventos = [
    { id: 1, nombre: "Regata Mallorca", fecha: "2025-10-12", ubicacion: "Mallorca", tripulacion: "Disponible", region: "Mallorca" },
    { id: 2, nombre: "Regata Valencia", fecha: "2025-11-05", ubicacion: "Valencia", tripulacion: "Faltan 2 puestos", region: "Valencia" },
  ];

  const foroPosts = [
    { id: 1, titulo: "Busco tripulación para Palma 2025", contenido: "Necesito 2 regatistas con experiencia en crucero", region: "Mallorca" },
    { id: 2, titulo: "Armador busca tripulación Ibiza Cup", contenido: "Plazas disponibles para tripulantes amateur", region: "Ibiza" },
  ];

  const filterByRegion = (items) =>
    region ? items.filter(i => i.region.toLowerCase().includes(region.toLowerCase())) : items;

  const wrapVertical = (items, render) => (
    <div className="max-w-3xl mx-auto p-6 flex flex-col gap-6">{items.map(render)}</div>
  );

  const renderRegatistas = () =>
    wrapVertical(filterByRegion(regatistas), r => (
      <div key={r.id} className="p-6 bg-white/10 rounded-xl backdrop-blur">
        <h3 className="font-bold text-lg text-white">{r.nombre}</h3>
        <p className="text-white/70">{r.experiencia}</p>
        <StarRating value={r.rating} />
      </div>
    ));

  const renderArmadores = () =>
    wrapVertical(filterByRegion(armadores), a => (
      <div key={a.id} className="p-6 bg-white/10 rounded-xl backdrop-blur">
        <h3 className="font-bold text-lg text-white">{a.nombre}</h3>
        <p className="text-white/70">Barco: {a.barco}</p>
        <p className="text-white/70">Regatas: {a.regatas.join(", ")}</p>
      </div>
    ));

  const renderClubes = () =>
    wrapVertical(filterByRegion(clubes), c => (
      <div key={c.id} className="p-6 bg-white/10 rounded-xl backdrop-blur">
        <h3 className="font-bold text-lg text-white">{c.nombre}</h3>
        <p className="text-white/70">{c.descripcion}</p>
      </div>
    ));

  const renderCalendario = () =>
    wrapVertical(filterByRegion(eventos), e => (
      <div key={e.id} className="p-6 bg-white/10 rounded-xl backdrop-blur">
        <h3 className="font-bold text-lg text-white">{e.nombre}</h3>
        <p className="text-white/70">Fecha: {e.fecha}</p>
        <p className="text-white/70">Ubicación: {e.ubicacion}</p>
        <p className="text-white/70">Tripulación: {e.tripulacion}</p>
      </div>
    ));

  const renderForo = () =>
    wrapVertical(filterByRegion(foroPosts), p => (
      <div key={p.id} className="p-6 bg-white/10 rounded-xl backdrop-blur">
        <h3 className="font-bold text-lg text-white">{p.titulo}</h3>
        <p className="text-white/70">{p.contenido}</p>
      </div>
    ));

  const bg = "url('/regata.jpg')";

  return (
    <div
      className="min-h-screen flex flex-col text-white relative"
      style={{ backgroundImage: bg, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-[#001a33]/60" />
      <div className="relative z-10 flex flex-col flex-grow">
        <nav className="bg-[#001a33]/90 backdrop-blur shadow p-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-sky-500 to-teal-400 flex items-center justify-center text-white font-bold">
                MR
              </div>
              <div>
                <div className="font-bold text-lg">MatchRace</div>
                <div className="text-xs text-white/70">Conecta regatistas, armadores y clubes</div>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-4">
              {["Inicio", "Foro", "Regatistas", "Armadores", "Clubes", "Calendario"].map((item) => (
                <button
                  key={item}
                  onClick={() => setView(item.toLowerCase())}
                  className="px-3 py-2 rounded-md text-sm hover:bg-white/10 transition"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <main className="flex-grow">
          {view === "inicio" && (
            <div className="max-w-4xl mx-auto p-12 text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                MatchRace — la red para regatas de crucero
              </h1>
              <p className="text-white/80 mb-6">Introduce tu región para filtrar perfiles, clubes, regatas y foro.</p>
              <div className="flex justify-center">
                <input
                  type="text"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  placeholder="Ej: Mallorca, Ibiza, Valencia"
                  className="w-full md:w-1/2 px-4 py-3 rounded-l-lg border border-white/40 bg-white/90 text-gray-900 placeholder-gray-600 focus:outline-none"
                />
                <button className="px-6 py-3 bg-sky-600 text-white font-semibold rounded-r-lg hover:bg-sky-700 transition">
                  Buscar
                </button>
              </div>
            </div>
          )}

          {view === "foro" && renderForo()}
          {view === "regatistas" && renderRegatistas()}
          {view === "armadores" && renderArmadores()}
          {view === "clubes" && renderClubes()}
          {view === "calendario" && renderCalendario()}
        </main>

        {/* Footer solo si no estamos en inicio */}
        {view !== "inicio" && (
          <footer className="bg-[#001a33]/90 backdrop-blur border-t border-white/20 p-4 text-center text-sm text-white/70 mt-auto">
            © {new Date().getFullYear()} MatchRace — MVP
          </footer>
        )}
      </div>
    </div>
  );
}

