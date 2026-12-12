
import { activites } from './activites';

export function getPlacesRestantes(id: string) {
  const activite = activites.find(item => item.id === id);

  if (!activite) return 0;

  return activite.capacite - activite.inscrits;
}

export function getActivitesDisponibles() {
  return activites.filter(
    item => item.capacite - item.inscrits > 0
  );
}

export function getActivitesCompletes() {
  return activites.filter(
    item => item.capacite - item.inscrits === 0
  );
}
