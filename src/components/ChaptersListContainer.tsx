import {
  IonButton,
  IonCard,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonPopover,
  useIonAlert,
  useIonRouter,
} from '@ionic/react';
import { ellipsisVertical } from 'ionicons/icons';
import { useState } from 'react';
import { formatDate, type Chapter } from '../models';
import { db } from '../db';
import './ChaptersListContainer.css';

interface ContainerProps {
  chapters: Chapter[];
  readOnly?: boolean;
  descending?: boolean;
}

// Chapitre dont le menu est ouvert, et le clic qui l'a ouvert (pour placer le menu)
interface OpenMenu {
  chapter: Chapter;
  event: Event;
}

const chapterLink = (chapter: Chapter) => `/stories/${chapter.storyId}/chapters/${chapter.id}`;

const ChaptersListContainer: React.FC<ContainerProps> = ({ chapters, readOnly, descending }) => {
  const [presentAlert] = useIonAlert();
  const router = useIonRouter();
  const [menu, setMenu] = useState<OpenMenu>();

  // Numéro et chapitre le plus récent calculés dans l'ordre croissant, quel que soit l'ordre d'affichage
  const ascending = [...chapters].sort((a, b) => a.order - b.order);
  const latest = ascending[ascending.length - 1];
  const sorted = descending ? [...ascending].reverse() : ascending;

  if (!sorted.length) {
    return <p className="text-italic">Aucun chapitre pour l'instant.</p>;
  }

  const confirmDelete = (chapter: Chapter) => {
    presentAlert({
      header: 'Supprimer ce chapitre ?',
      message: 'Cette action est définitive.',
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        { text: 'Supprimer', role: 'destructive', handler: () => db.chapters.delete(chapter.id) },
      ],
    });
  };

  return (
    <div className="chapters-list">
      {sorted.map((chapter) => (
        <IonCard
          key={chapter.id}
          className={chapter === latest && !readOnly ? 'chapter-card parchment-card chapter-card-latest' : 'chapter-card parchment-card'}
          routerLink={chapterLink(chapter)}
        >
          <div className="chapter-card-content">
            <div>
              <p className="chapter-card-title">{chapter.title}</p>
              <p className="chapter-card-date">{!readOnly && formatDate(chapter.updatedAt)}</p>
            </div>
            {/* Ouvre le menu sans déclencher l'ouverture du chapitre */}
            {!readOnly && (
              <IonButton
                fill="clear"
                color="dark"
                aria-label="Options du chapitre"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setMenu({ chapter, event: e.nativeEvent });
                }}
              >
                <IonIcon slot="icon-only" icon={ellipsisVertical} />
              </IonButton>
            )}
          </div>
        </IonCard>
      ))}

      {/* Un seul menu pour toute la liste, hors des cartes pour qu'un clic dedans n'ouvre pas le chapitre */}
      <IonPopover
        className="options-menu"
        isOpen={!!menu}
        event={menu?.event}
        onDidDismiss={() => setMenu(undefined)}
        dismissOnSelect
      >
        {menu && (
          <IonList lines="none">
            <IonItem button detail={false} onClick={() => router.push(`${chapterLink(menu.chapter)}?edit`)}>
              <IonLabel>Éditer</IonLabel>
            </IonItem>
            <IonItem button detail={false} onClick={() => confirmDelete(menu.chapter)}>
              <IonLabel>Supprimer</IonLabel>
            </IonItem>
          </IonList>
        )}
      </IonPopover>
    </div>
  );
};

export default ChaptersListContainer;
