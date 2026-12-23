// Legt für die Tests drei Testnutzer an, falls noch keine da sind (die App selbst startet ohne Nutzer).
module.exports = (p) => p.addInitScript(() => {
  if (!localStorage.getItem('murdoku.v1')) localStorage.setItem('murdoku.v1', JSON.stringify({ current: null,
    users: [['t1', 'Test A', '#FF9F5A'], ['t2', 'Test B', '#7EE8C4'], ['t3', 'Test C', '#C9A2FF']].map(([id, name, color]) => ({ id, name, color })) }));
});
