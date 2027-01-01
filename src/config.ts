// Zentrale Einstellungen. Hier Name und Texte der Seite ändern.
export const SEITE = {
  name: '0 to Hero – Electronics',
  untertitel: 'Dein Einstieg in ein digitales Zeitalter',
  mission: 'Diese Website wurde gebaut, um jedem Menschen die Möglichkeit zu geben, zu verstehen, was um ihn herum passiert: von der blinkenden LED bis zum selbst lernenden Roboterarm.',
  repo: 'https://github.com/ZEN-ZER0-NULL/zerotohero-Electronics', // Link zum GitHub-Repository
};

// Übersicht der archivierten Kurse (Türklingel, Fahrroboter).
export const ARCHIV = `${SEITE.repo}/blob/main/docs/archiv.md`;

/** Pfad relativ zur Basis der Seite (wichtig für GitHub Pages unter /repo-name/). */
export function url(pfad = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = pfad.replace(/^\//, '');
  return `${base}/${p}`;
}
