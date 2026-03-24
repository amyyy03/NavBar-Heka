import * as React from "react";
import styles from "./Navbar.module.scss";
import { INavbarProps } from "./INavbarProps";

export const Navbar: React.FC<INavbarProps> = (props) => {
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  // Lista de todos los links que ya definiste en props (no añadí nada nuevo)
  const allLinks = [
    // NOSOTROS
    { label: "Misión", url: props.nosMisionUrl },
    { label: "Visión", url: props.nosVisionUrl },
    { label: "Estrategia", url: props.nosEstrategiaUrl },
    { label: "Cultura", url: props.nosCulturaUrl },

    // BENEFICIOS
    { label: "Seguro", url: props.benSeguroUrl },
    { label: "Alianzas", url: props.benAlianzasUrl },
    { label: "Convenios", url: props.benConveniosUrl },
    { label: "Plan Teléfono", url: props.benPlanTelUrl },
    { label: "Plan Carrera", url: props.benPlanCarreraUrl },

    // POLÍTICAS & PROCEDIMIENTOS
    { label: "Reglamento", url: props.ppReglamentoUrl },
    { label: "Código de Ética", url: props.ppConductaUrl },
    { label: "Procesos de Inducción", url: props.ppInduccionUrl },
    { label: "Vacaciones y Ausentismos", url: props.ppVacacionesUrl },
    { label: "Reembolsos y Gastos", url: props.ppReembolsosUrl },
    { label: "Uso de Caja Chica", url: props.ppCajaChicaUrl },
    { label: "Manejo de Proveedores", url: props.ppProveedoresUrl },
    { label: "Seguridad de Información", url: props.ppSegInfoUrl },

    // COMUNICACIONES
    { label: "Noticias", url: props.comNoticiasUrl },
    { label: "Boletines Artículos", url: props.comBoletinesArtUrl },
    { label: "Boletines Prensa", url: props.comBoletinesPrensaUrl },
    { label: "Comunicaciones Internas", url: props.comInternasUrl },
    { label: "Cumpleaños", url: props.comCumpleanosUrl },
    { label: "Planificación Mensual", url: props.comPlanMensualUrl },
    { label: "Feriados", url: props.comFeriadosUrl },

    // MESA DE SERVICIO
    { label: "Rol de Pago", url: props.msRolPagoUrl },
    { label: "Solicitud de Certificados", url: props.msCertificadosUrl },
    { label: "Permisos y Ausentismos", url: props.msPermisosUrl },
    { label: "Liquidaciones Asociados", url: props.msLiquidacionesAsociadosUrl },
    { label: "Liquidaciones Socios", url: props.msLiquidacionesSociosUrl },

    // REPORTERÍA
    { label: "Cartera", url: props.repCarteraUrl },
    { label: "Liquidaciones", url: props.repLiquidacionesUrl },
  ];

  // filtro de búsqueda (uso indexOf para compatibilidad con ES5 targets)
  const results = allLinks.filter(item =>
    item.label.toLowerCase().indexOf(query.trim().toLowerCase()) !== -1
  );

  // cerrar al click fuera
  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(`.${styles.hekaNav}`)) {
        setOpenMenu(null);
        setSearchOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const toggleMenu = (key: string) => {
    setOpenMenu(prev => (prev === key ? null : key));
  };

  return (
    <nav className={styles.hekaNav}>
      <div className={styles.navInner}>

        {/* LOGO (mantenido simple, puedes reemplazar por tu SVG) */}
        <div className={styles.brand}>
          <a href="/">
            <svg width="150" height="45" viewBox="0 0 109 33" xmlns="http://www.w3.org/2000/svg" aria-label="HEKA">
              <path d="M18.0682 0V5.72529V14.2007V18.4385V18.5286H4.93182V18.4385V14.2007V5.72529V0H0V33H4.93182V27.0943V22.7664H18.0682V27.0943V33H23V0H18.0682Z" fill="white"/>
              <path d="M29 0V33H49V28.2534H33.9073V20.3875H47.1944V15.8671H33.9073V12.5805V9.87878V4.65606H48.6758V0H29Z" fill="white"/>
              <path d="M72.2954 0L60.9351 14.9672V0H56V33H60.9351V22.2254L65.1719 16.7255L73.7386 33H79L68.2914 12.668L77.9756 0H72.2954Z" fill="white"/>
              <path d="M95.9999 0L83 33H87.739L88.7391 30.389H103.304L104.261 33H109L95.9999 0ZM95.9999 11.0302L101.695 26.1569H90.3041L95.9999 11.0302Z" fill="white"/>
            </svg>
          </a>
        </div>

        {/* NAV MENUS */}
        <ul className={styles.navMenu}>

          {/* NOSOTROS */}
          <li
            className={`${styles.navItem} ${openMenu === "nosotros" ? styles.active : ""}`}
            onMouseEnter={() => setOpenMenu("nosotros")}
            onMouseLeave={() => setOpenMenu(null)}
            onClick={() => toggleMenu("nosotros")}
          >
            <span className={styles.navLink}>Nosotros ▾</span>

            <div className={`${styles.navDropdown} ${openMenu === "nosotros" ? styles.show : ""}`}>
              <div className={styles.dropdownInner}>
                <ul className={styles.dropdownList}>
                  <li><a className={styles.dropLink} href={props.nosMisionUrl}>Misión</a></li>
                  <li><a className={styles.dropLink} href={props.nosVisionUrl}>Visión</a></li>
                  <li><a className={styles.dropLink} href={props.nosEstrategiaUrl}>Estrategia</a></li>
                  <li><a className={styles.dropLink} href={props.nosCulturaUrl}>Cultura</a></li>
                </ul>
              </div>
            </div>
          </li>

          {/* BENEFICIOS */}
          <li
            className={`${styles.navItem} ${openMenu === "beneficios" ? styles.active : ""}`}
            onMouseEnter={() => setOpenMenu("beneficios")}
            onMouseLeave={() => setOpenMenu(null)}
            onClick={() => toggleMenu("beneficios")}
          >
            <span className={styles.navLink}>Beneficios ▾</span>

            <div className={`${styles.navDropdown} ${openMenu === "beneficios" ? styles.show : ""}`}>
              <div className={styles.dropdownInner}>
                <ul className={styles.dropdownList}>
                  <li><a className={styles.dropLink} href={props.benSeguroUrl}>Seguro</a></li>
                  <li><a className={styles.dropLink} href={props.benAlianzasUrl}>Alianzas</a></li>
                  <li><a className={styles.dropLink} href={props.benConveniosUrl}>Convenios</a></li>
                  <li><a className={styles.dropLink} href={props.benPlanTelUrl}>Plan Teléfono</a></li>
                  <li><a className={styles.dropLink} href={props.benPlanCarreraUrl}>Plan Carrera</a></li>
                </ul>
              </div>
            </div>
          </li>

          {/* POLÍTICAS Y PROCEDIMIENTOS */}
          <li
            className={`${styles.navItem} ${openMenu === "politicas" ? styles.active : ""}`}
            onMouseEnter={() => setOpenMenu("politicas")}
            onMouseLeave={() => setOpenMenu(null)}
            onClick={() => toggleMenu("politicas")}
          >
            <span className={styles.navLink}>Políticas y Proc. ▾</span>

            <div className={`${styles.navDropdown} ${openMenu === "politicas" ? styles.show : ""}`}>
              <div className={styles.dropdownInner}>
                <ul className={styles.dropdownList}>
                  <li><a className={styles.dropLink} href={props.ppReglamentoUrl}>Reglamento</a></li>
                  <li><a className={styles.dropLink} href={props.ppConductaUrl}>Código de Conducta</a></li>
                  <li><a className={styles.dropLink} href={props.ppInduccionUrl}>Procesos de Inducción</a></li>
                  <li><a className={styles.dropLink} href={props.ppVacacionesUrl}>Vacaciones y Ausentismos</a></li>
                  <li><a className={styles.dropLink} href={props.ppReembolsosUrl}>Reembolsos y Gastos</a></li>
                  <li><a className={styles.dropLink} href={props.ppCajaChicaUrl}>Uso de Caja Chica</a></li>
                  <li><a className={styles.dropLink} href={props.ppProveedoresUrl}>Manejo de Proveedores</a></li>
                  <li><a className={styles.dropLink} href={props.ppSegInfoUrl}>Seguridad de Información</a></li>
                </ul>
              </div>
            </div>
          </li>

          {/* COMUNICACIONES */}
          <li
            className={`${styles.navItem} ${openMenu === "comunicaciones" ? styles.active : ""}`}
            onMouseEnter={() => setOpenMenu("comunicaciones")}
            onMouseLeave={() => setOpenMenu(null)}
            onClick={() => toggleMenu("comunicaciones")}
          >
            <span className={styles.navLink}>Comunicaciones ▾</span>

            <div className={`${styles.navDropdown} ${openMenu === "comunicaciones" ? styles.show : ""}`}>
              <div className={styles.dropdownInner}>
                <ul className={styles.dropdownList}>
                  <li><a className={styles.dropLink} href={props.comNoticiasUrl}>Noticias</a></li>
                  <li><a className={styles.dropLink} href={props.comBoletinesArtUrl}>Boletines Artículos</a></li>
                  <li><a className={styles.dropLink} href={props.comBoletinesPrensaUrl}>Boletines Prensa</a></li>
                  <li><a className={styles.dropLink} href={props.comInternasUrl}>Comunicaciones Internas</a></li>
                  <li><a className={styles.dropLink} href={props.comCumpleanosUrl}>Cumpleaños</a></li>
                  <li><a className={styles.dropLink} href={props.comPlanMensualUrl}>Planificación Mensual</a></li>
                  <li><a className={styles.dropLink} href={props.comFeriadosUrl}>Feriados</a></li>
                </ul>
              </div>
            </div>
          </li>

          {/* MESA DE SERVICIO */}
          <li
            className={`${styles.navItem} ${openMenu === "mesa" ? styles.active : ""}`}
            onMouseEnter={() => setOpenMenu("mesa")}
            onMouseLeave={() => setOpenMenu(null)}
            onClick={() => toggleMenu("mesa")}
          >
            <span className={styles.navLink}>Mesa de Servicio ▾</span>

            <div className={`${styles.navDropdown} ${openMenu === "mesa" ? styles.show : ""}`}>
              <div className={styles.dropdownInner}>
                <ul className={styles.dropdownList}>
                  <li><a className={styles.dropLink} href={props.msRolPagoUrl}>Rol de Pago</a></li>
                  <li><a className={styles.dropLink} href={props.msCertificadosUrl}>Solicitud de Certificados</a></li>
                  <li><a className={styles.dropLink} href={props.msPermisosUrl}>Permisos y Ausentismos</a></li>
                  <li><a className={styles.dropLink} href={props.msLiquidacionesAsociadosUrl}>Liquidaciones Asociados</a></li>
                  <li><a className={styles.dropLink} href={props.msLiquidacionesSociosUrl}>Liquidaciones Socios</a></li>
                </ul>
              </div>
            </div>
          </li>

          {/* REPORTERÍA */}
          <li
            className={`${styles.navItem} ${openMenu === "reporteria" ? styles.active : ""}`}
            onMouseEnter={() => setOpenMenu("reporteria")}
            onMouseLeave={() => setOpenMenu(null)}
            onClick={() => toggleMenu("reporteria")}
          >
            <span className={styles.navLink}>Reportería ▾</span>

            <div className={`${styles.navDropdown} ${openMenu === "reporteria" ? styles.show : ""}`}>
              <div className={styles.dropdownInner}>
                <ul className={styles.dropdownList}>
                  <li><a className={styles.dropLink} href={props.repCarteraUrl}>Cartera</a></li>
                  <li><a className={styles.dropLink} href={props.repLiquidacionesUrl}>Liquidaciones</a></li>
                </ul>
              </div>
            </div>
          </li>

        </ul>

        {/* SEARCH (icono + dropdown) */}
<div
  style={{ marginLeft: "auto", position: "relative" }}
  className={styles.searchItem}
>
  <button
    aria-label="Buscar"
    onClick={(e) => {
      e.stopPropagation();
      setSearchOpen(prev => !prev);
    }}
    style={{
      background: "transparent",
      border: "none",
      cursor: "pointer",
      padding: 0,
      display: "flex",
      alignItems: "center"
    }}
  >
    <svg width="22" height="22" viewBox="0 0 48 48" role="img" aria-hidden>
      <path d="M41.5312 24.3438C42.1172 24.9688 42.1172 25.9453 41.5312 26.5703C40.9062 27.1562 39.9297 27.1562 39.3047 26.5703L34.6562 21.8828C33.0547 22.9375 31.1016 23.4844 28.9922 23.2109C25.3984 22.7031 22.5078 19.7734 22.0391 16.2188C21.375 10.9062 25.8672 6.41406 31.1797 7.07812C34.7344 7.54688 37.6641 10.4375 38.1719 14.0312C38.4453 16.1406 37.8984 18.0938 36.8438 19.6562L41.5312 24.3438ZM25.0859 15.125C25.0859 17.8984 27.3125 20.125 30.0859 20.125C32.8203 20.125 35.0859 17.8984 35.0859 15.125C35.0859 12.3906 32.8203 10.125 30.0859 10.125C27.3125 10.125 25.0859 12.3906 25.0859 15.125Z" fill="white"></path>
    </svg>
  </button>

  <div
    className={`${styles.searchDropdown} ${searchOpen ? styles.show : ""}`}
    onClick={(e) => e.stopPropagation()}
  >
    <input
      className={styles.searchInput}
      placeholder="Buscar..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      autoFocus
    />

    <ul className={styles.searchResults}>
      {results.length === 0 && (
        <li className={styles.noResults}>No hay resultados</li>
      )}

      {results.map((r, i) => (
        <li key={i}>
          <a className={styles.dropLink} href={r.url}>
            {r.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
</div>


      </div>
    </nav>
  );
};
