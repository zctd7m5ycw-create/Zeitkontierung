/**
 * Informationen zur App: Version und Status der dauerhaften Speicherung.
 */
import { useEffect, useState } from 'react';
import { APP_VERSION } from '@/config/appConfig';
import { getPersistenceStatus, type PersistenceStatus } from '@/data/storagePersistence';
import { List, ListRow } from '@/ui/List';

const PERSISTENCE_LABELS: Record<PersistenceStatus, string> = {
  persisted: 'Dauerhaft',
  'not-persisted': 'Nicht garantiert',
  unsupported: 'Unbekannt',
};

export function AboutSection() {
  const [persistence, setPersistence] = useState<PersistenceStatus | null>(null);

  useEffect(() => {
    let active = true;
    void getPersistenceStatus().then((status) => {
      if (active) setPersistence(status);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <List
      title="Info"
      footer="Tipp: Füge die App zum Startbildschirm hinzu – auf dem iPhone in Safari über „Teilen → Zum Home-Bildschirm“, auf Android in Chrome über „⋮ → Zum Startbildschirm hinzufügen“. So bleiben die Daten dauerhaft auf dem Gerät gespeichert."
    >
      <ListRow title="Version" trailing={APP_VERSION} />
      <ListRow title="Speicherung" trailing={persistence ? PERSISTENCE_LABELS[persistence] : '…'} />
    </List>
  );
}
