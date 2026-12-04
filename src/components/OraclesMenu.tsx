import { useRef, useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonChip,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonMenu,
  IonRow,
  IonToolbar,
} from '@ionic/react';
import { caretBack, close } from 'ionicons/icons';
import { useLiveQuery } from 'dexie-react-hooks';
import Oracle from './Oracle';
import OracleDetails from './OracleDetails';
import FavoriteButton from './FavoriteButton';
import { ORACLES } from '../data/oracles';
import { ORACLE_CATEGORIES, type Oracle as OracleModel, type OracleCategory } from '../models';
import { db } from '../db';
import './OraclesMenu.css';

interface OraclesMenuProps {
  contentId: string;
  onInsert?: (text: string, source: string) => void;
}

// Panneau qui s'ouvre en glissant depuis le bord droit de l'écran
const OraclesMenu: React.FC<OraclesMenuProps> = ({ contentId, onInsert }) => {
  const menu = useRef<HTMLIonMenuElement>(null);
  const [filter, setFilter] = useState<OracleCategory>();
  // Oracle affiché en détail, ou aucun pour la liste
  const [selected, setSelected] = useState<OracleModel>();
  const favoriteIds = useLiveQuery(() => db.favorites.toArray(), [], []).map((favorite) => favorite.oracleId);
  const isFavorite = (oracle: OracleModel) => favoriteIds.includes(oracle.id);

  // Oracles de la catégorie filtrée, favoris en premier puis classés par order
  const oracles = ORACLES.filter((oracle) => !filter || oracle.category === filter).sort(
    (a, b) => Number(isFavorite(b)) - Number(isFavorite(a)) || a.order - b.order
  );

  // Insère le résultat puis referme le panneau pour revenir à l'éditeur
  const insert = (text: string, source: string) => {
    onInsert?.(text, source);
    menu.current?.close();
  };

  return (
    <IonMenu ref={menu} className="oracles-menu" menuId="oracles" side="end" type="overlay" contentId={contentId}>
      {/* Barre du haut uniquement dans le détail : la liste a sa propre bannière */}
      {selected && (
        <IonHeader className="ion-no-border">
          <IonToolbar className="detail-toolbar">
            <IonButtons slot="start">
              <IonButton className="oracle-back" aria-label="Retour" onClick={() => setSelected(undefined)}>
                <IonIcon slot="icon-only" icon={caretBack} />
              </IonButton>
            </IonButtons>
            <IonButtons slot="end">
              <FavoriteButton oracleId={selected.id} favorite={isFavorite(selected)} />
            </IonButtons>
          </IonToolbar>
        </IonHeader>
      )}
      <IonContent className="ion-padding">
        {selected ? (
          <OracleDetails key={selected.id} oracle={selected} onInsert={onInsert && insert} />
        ) : (
          <>
            <div className="wave-banner oracles-banner">
              <IonButton className="oracles-close" fill="clear" color="dark" aria-label="Fermer" onClick={() => menu.current?.close()}>
                <IonIcon slot="icon-only" icon={close} />
              </IonButton>
              <h1 className="main-title oracles-title">Oracles</h1>
              <div className="category-filters">
                <IonChip className={!filter ? 'category-filter active' : 'category-filter'} onClick={() => setFilter(undefined)}>
                  Tous
                </IonChip>
                {ORACLE_CATEGORIES.map((category) => (
                  <IonChip
                    key={category.key}
                    className={category.key === filter ? 'category-filter active' : 'category-filter'}
                    onClick={() => setFilter(category.key === filter ? undefined : category.key)}
                  >
                    {category.label}
                  </IonChip>
                ))}
              </div>
            </div>
            <IonGrid className="oracles-grid">
              <IonRow>
                {oracles.map((oracle) => (
                  <IonCol size="6" key={oracle.id}>
                    <Oracle oracle={oracle} favorite={isFavorite(oracle)} onOpen={() => setSelected(oracle)} />
                  </IonCol>
                ))}
              </IonRow>
            </IonGrid>
          </>
        )}
      </IonContent>
    </IonMenu>
  );
};

export default OraclesMenu;
