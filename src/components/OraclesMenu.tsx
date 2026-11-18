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
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { arrowBack, helpCircle } from 'ionicons/icons';
import { useLiveQuery } from 'dexie-react-hooks';
import Oracle from './Oracle';
import OracleDetails from './OracleDetails';
import FavoriteButton from './FavoriteButton';
import { ORACLES } from '../data/oracles';
import { ORACLE_CATEGORIES, categoryStyle, type Oracle as OracleModel, type OracleCategory } from '../models';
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
      <IonHeader className="ion-no-border">
        <IonToolbar>
          {/* Depuis le détail : retour à la liste. Depuis la liste : fermeture du panneau */}
          <IonButtons slot="start">
            <IonButton aria-label="Retour" onClick={() => (selected ? setSelected(undefined) : menu.current?.close())}>
              <IonIcon slot="icon-only" icon={arrowBack} />
            </IonButton>
          </IonButtons>
          {selected ? (
            <IonButtons slot="end">
              <FavoriteButton oracleId={selected.id} favorite={isFavorite(selected)} />
            </IonButtons>
          ) : (
            <>
              <IonTitle>Oracles</IonTitle>
              <IonButtons slot="end">
                <IonButton aria-label="Aide">
                  <IonIcon slot="icon-only" icon={helpCircle} />
                </IonButton>
              </IonButtons>
            </>
          )}
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {selected ? (
          <OracleDetails key={selected.id} oracle={selected} onInsert={onInsert && insert} />
        ) : (
          <>
            <div className="category-filters">
              {ORACLE_CATEGORIES.map((category) => (
                <IonChip
                  key={category.key}
                  outline
                  className={category.key === filter ? 'category-filter active' : 'category-filter'}
                  style={categoryStyle(category.key)}
                  onClick={() => setFilter(category.key === filter ? undefined : category.key)}
                >
                  {category.label}
                </IonChip>
              ))}
            </div>
            <IonGrid>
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
