import { IonButton, IonIcon } from '@ionic/react';
import { star, starOutline } from 'ionicons/icons';
import { db } from '../db';
import './FavoriteButton.css';

interface FavoriteButtonProps {
  oracleId: string;
  favorite: boolean;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ oracleId, favorite }) => (
  <IonButton
    className="favorite-button"
    fill="clear"
    aria-label={favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
    onClick={(e) => {
      // Évite d'ouvrir l'oracle quand l'étoile est dans un carré cliquable
      e.stopPropagation();
      if (favorite) db.favorites.delete(oracleId);
      else db.favorites.put({ oracleId });
    }}
  >
    <IonIcon slot="icon-only" icon={favorite ? star : starOutline} className={favorite ? 'favorite-icon' : undefined} />
  </IonButton>
);

export default FavoriteButton;
