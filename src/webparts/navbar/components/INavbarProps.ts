export interface INavbarProps {
  // optional logo url (no es necesario si usas SVG inline)
  logo?: string;

  // --- NOSOTROS ---
  nosMisionUrl: string;
  nosVisionUrl: string;
  nosEstrategiaUrl: string;
  nosCulturaUrl: string;

  // --- BENEFICIOS ---
  benSeguroUrl: string;
  benAlianzasUrl: string;
  benConveniosUrl: string;
  benPlanTelUrl: string;
  benPlanCarreraUrl: string;

  // --- POLÍTICAS & PROCEDIMIENTOS ---
  ppReglamentoUrl: string;
  ppConductaUrl: string;
  ppInduccionUrl: string;
  ppVacacionesUrl: string;
  ppReembolsosUrl: string;
  ppCajaChicaUrl: string;
  ppProveedoresUrl: string;
  ppSegInfoUrl: string;

  // --- COMUNICACIONES ---
  comNoticiasUrl: string;
  comBoletinesArtUrl: string;
  comBoletinesPrensaUrl: string;
  comInternasUrl: string;
  comCumpleanosUrl: string;
  comPlanMensualUrl: string;
  comFeriadosUrl: string;

  // --- MESA DE SERVICIO ---
  msRolPagoUrl: string;
  msCertificadosUrl: string;
  msPermisosUrl: string;
  msLiquidacionesAsociadosUrl: string;
  msLiquidacionesSociosUrl: string;

  // --- REPORTERÍA ---
  repCarteraUrl: string;
  repLiquidacionesUrl: string;
}
