import React, { useState } from "react";
import "./App.css";

type Cursos = {
  id: string;
  titulo: string;
  category: string;
  duracion: string;
 descripcion: string;
};

type Certificado = {
  id: string;
  titulo: string;
  universidad: string;
  date: string;
  estado: "Activo" | "Inactivo";
  instructor: string;
  duracion: string;
 descripcion: string;
  skills: string[];
};

export default function App(): JSX.Element {
  const [ruta, setRuta] = useState<"Principal" | "Cursoss" | "certs" | "profile" | "achievements">("Principal");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string | null>(null);

  // Mock data
  const Cursoss: Cursos[] = [
    { id: "c1", titulo: "Desarrollo web Full Stack", category: "Software", duracion: "50 horas",descripcion: "Curso completo que cubre frontend y backend." },
    { id: "c2", titulo: "React Avanzado", category: "Programacion", duracion: "30 horas",descripcion: "Hooks, rendimiento y patrones." },
    { id: "c3", titulo: "Node.js APIs", category: "Software", duracion: "40 horas",descripcion: "Construcción de APIs con Express y TypeScript." },
    { id: "c4", titulo: "Diseño UI/UX", category: "Diseño", duracion: "20 horas",descripcion: "Principios de diseño y prototipado." }
  ];

  const [Certificados] = useState<Certificado[]>([
    {
      id: "cert-2024-001",
      titulo: "Desarrollo web Full Stack",
      universidad: "Universidad Católica de Pereira",
      date: "15 de marzo, 2024",
      estado: "Activo",
      instructor: "Dr. Carlos Martinez",
      duracion: "50 horas",
     descripcion: "Curso completo de desarrollo web que cubre frontend, backend y bases de datos.",
      skills: ["React", "Node.js", "MongoDB", "TypeScript", "REST APIs"]
    }
  ]);

  const achievements = [
    { id: "logro-1", titulo: "Sin Descanso", text: "Juega durante 7 días seguidos" },
    { id: "logro-2", titulo: "Invicto", text: "Gana 10 partidas seguidas" },
    { id: "logro-3", titulo: "La última pieza", text: "Completa un rompecabezas al 100%" }
  ];

  const [selectedCertificado, setSelectedCertificado] = useState<Certificado | null>(null);

  // perfil
  const [profile, setProfile] = useState({
    name: "coral",
    email: "coral.david@example.com",
    phone: "",
    address: "",
    password: "",
    bio: "Apasionado por aprender tecnología.",
  });

  // navegadorr
  function Nav() {
    return (
      <header className="topbar">
        <div className="brand">panel estudiante</div>
        <nav className="navlinks">
          <button className={ruta === "Principal" ? "active" : ""} onClick={() => setRuta("Principal")}>Principal</button>
          <button className={ruta === "Cursoss" ? "active" : ""} onClick={() => setRuta("Cursoss")}>Cursos</button>
          <button className={ruta === "achievements" ? "active" : ""} onClick={() => setRuta("achievements")}>Logros</button>
          <button className={ruta === "certs" ? "active" : ""} onClick={() => setRuta("certs")}>Certificados</button>
          <button className={ruta === "profile" ? "active" : ""} onClick={() => setRuta("profile")}>Perfil</button>
        </nav>
        <div className="avatar">GG</div>
      </header>
    );
  }

  function Principal() {
    return (
      <section className="Principal">
        <div className="stats">
          <div className="stat-card">
            <div className="stat-num">4</div>
            <div className="stat-label">Total certificados</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">2</div>
            <div className="stat-label">Cursos en proceso</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">0</div>
            <div className="stat-label">Completados</div>
          </div>
        </div>

        <div className="progress-area">
          <h3>Progreso del Reto</h3>
          <div className="progress-shell">
            <div className="progress-bar" style={{ width: "85%" }} />
            <div className="progress-text">85%</div>
          </div>

          <h3>Experiencia Ganada</h3>
          <div className="xp-shell">
            <div className="xp-bar" style={{ width: "50%" }} />
            <div className="xp-text">50/100 xp</div>
          </div>
        </div>

      </section>
    );
  }

  function CursossPage() {
    const filtered = Cursoss.filter(c => (filter ? c.category === filter : true) && c.titulo.toLowerCase().includes(search.toLowerCase()));

    return (
      <section className="Cursoss">
        <div className="controls">
          <input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
          <div className="chips">
            <button onClick={() => setFilter(null)} className={!filter ? "chip active" : "chip"}>Todos</button>
            <button onClick={() => setFilter("Programacion")} className={filter === "Programacion" ? "chip active" : "chip"}>Programacion</button>
            <button onClick={() => setFilter("Diseño")} className={filter === "Diseño" ? "chip active" : "chip"}>Diseño</button>
            <button onClick={() => setFilter("Software")} className={filter === "Software" ? "chip active" : "chip"}>Software</button>
          </div>
        </div>

        <div className="cards-grid">
          {filtered.map(Cursos => (
            <article key={Cursos.id} className="card">
              <div className="card-image" />
              <div className="card-body">
                <h4>{Cursos.titulo}</h4>
                <p className="muted">{Cursos.category} • {Cursos.duracion}</p>
                <p className="small-desc">{Cursos.descripcion}</p>
                <div className="card-actions">
                  <button onClick={() => alert(`Ver curso: ${Cursos.titulo}`)}>Ver</button>
                  <button onClick={() => alert("Inscribirse (demo)")}>Inscribirse</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  function CertificadosPage() {
    return (
      <section className="certs">
        <h2>Mis certificados</h2>
        <div className="cards-grid">
          {Certificados.map(cert => (
            <article key={cert.id} className="card cert-card">
              <div className="card-body">
                <h4>{cert.titulo}</h4>
                <p className="muted">{cert.universidad}</p>
                <p className="small-desc">Emitido: {cert.date}</p>
                <div className="card-actions">
                  <button onClick={() => { setSelectedCertificado(cert); setRuta("certs"); }}>Ver</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {selectedCertificado && (
          <div className="cert-detail">
            <button className="back" onClick={() => setSelectedCertificado(null)}>← Volver</button>
            <div className="cert-visual">
              <div className="cert-hero">
                <div className="check">✓</div>
                <h3>Certificado de Finalizacion</h3>
                <h2>{selectedCertificado.titulo}</h2>
                <p className="muted">{selectedCertificado.universidad}</p>
                <div className="meta-row">
                  <div>
                    <small>Fecha de Emisión</small>
                    <div>{selectedCertificado.date}</div>
                  </div>
                  <div>
                    <small>ID del certificado</small>
                    <div>{selectedCertificado.id}</div>
                  </div>
                </div>
              </div>

              <div className="cert-details">
                <h3>Detalles del Certificado <span className="badge">{selectedCertificado.estado}</span></h3>
                <div className="two-col">
                  <div>
                    <strong>Categoría</strong>
                    <div>Desarrollo</div>

                    <strong>Duración</strong>
                    <div>{selectedCertificado.duracion}</div>

                    <strong>Descripción</strong>
                    <div className="muted">{selectedCertificado.description}</div>
                  </div>
                  <div>
                    <strong>Instructor</strong>
                    <div>{selectedCertificado.instructor}</div>

                    <strong>Fecha de Emision</strong>
                    <div>{selectedCertificado.date}</div>

                    <strong>Habilidades</strong>
                    <div>{selectedCertificado.skills.join(" • ")}</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </section>
    );
  }

  function ProfilePage() {
    function updateField<K extends keyof typeof profile>(k: K, v: string) {
      setProfile(prev => ({ ...prev, [k]: v }));
    }

    return (
      <section className="profile">
        <h2>Editar Perfil</h2>
        <div className="profile-grid">
          <div className="avatar-big">GG</div>
          <div className="form">
            <label>Nombre completo</label>
            <input value={profile.name} onChange={e => updateField("name", e.target.value)} />

            <label>Correo electrónico</label>
            <input value={profile.email} onChange={e => updateField("email", e.target.value)} />

            <label>Teléfono</label>
            <input value={profile.phone} onChange={e => updateField("phone", e.target.value)} />

            <label>Dirección</label>
            <input value={profile.address} onChange={e => updateField("address", e.target.value)} />

            <label>Clave</label>
            <input value={profile.password} onChange={e => updateField("password", e.target.value)} type="password" />

            <label>Biografía</label>
            <textarea value={profile.bio} onChange={e => updateField("bio", e.target.value)} />

            <div className="form-actions">
              <button onClick={() => alert("Guardado (demo)")}>Guardar Cambios</button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  function AchievementsPage() {
    return (
      <section className="achievements">
        <h2>Logros Desbloqueados</h2>
        <div className="progress-prominent">
          <div className="big-progress">Progreso del Reto</div>
          <div className="progress-shell">
            <div className="progress-bar" style={{ width: "85%" }} />
          </div>
        </div>

        <div className="ach-grid">
          {achievements.map(a => (
            <div key={a.id} className="achievement-card">
              <h4>{a.titulo}</h4>
              <p>{a.text}</p>
              <button onClick={() => alert(`${a.titulo}: ¡Desbloqueado!`)}>¡Desbloqueado!</button>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button onClick={() => alert("Continuar Jugando (demo)")}>Continuar Jugando</button>
        </div>
      </section>
    );
  }

  return (
    <div className="app-root">
      <Nav />
      <main className="main">
        {ruta === "Principal" && <Principal />}
        {ruta === "Cursoss" && <CursossPage />}
        {ruta === "certs" && <CertificadosPage />}
        {ruta === "profile" && <ProfilePage />}
        {ruta === "achievements" && <AchievementsPage />}
      </main>

      
      <footer className="footer">grupo con dos reclutados y uno se excluyo solo XD</footer>

      
    </div>
  );
}

