// URL de base du backend Spring Boot (port 8089).
// Elle reprend le protocole et l'hôte de la page : si le front est servi
// en HTTPS, l'API est appelée en HTTPS, sans URL écrite en dur.
const loc = globalThis.location;

export const API_BASE_URL = `${loc.protocol}//${loc.hostname}:8089`;
