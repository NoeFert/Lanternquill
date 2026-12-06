import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonPopover,
  IonToolbar,
  useIonAlert,
  useIonToast,
  useIonRouter,
} from '@ionic/react';
import { add, caretBack, ellipsisVertical, swapVertical, warningOutline } from 'ionicons/icons';
import { useLiveQuery } from 'dexie-react-hooks';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import './StoryDetail.css';
import ChaptersListContainer from '../components/ChaptersListContainer';
import NewStoryModal from '../components/NewStoryModal';
import { db } from '../db';
import { GUIDE_ID } from '../data/guide';
// DEV : brouillon du guide, à retirer avant la mise en production
import { GUIDE_DRAFT_ID, copyGuideContents } from '../data/guideDraft';
import type { Chapter } from '../models';

const StoryDetail: React.FC = () => {
  const { id = '' } = useParams<{ id: string }>();
  const story = useLiveQuery(() => db.stories.get(id), [id]);
  const chapters = useLiveQuery(() => db.chapters.where('storyId').equals(id).toArray(), [id]) ?? [];

  const [isEditOpen, setIsEditOpen] = useState(false);
  // Ordre d'affichage des chapitres, enregistré dans chaque journal : croissant par défaut
  const descending = story?.descending ?? false;
  const toggleOrder = () => db.stories.update(id, { descending: !descending });
  const [presentAlert] = useIonAlert();
  const [presentToast] = useIonToast();
  const router = useIonRouter();

  const addChapter = async () => {
    const order = Math.max(0, ...chapters.map((c) => c.order)) + 1;
    const chapter: Chapter = {
      id: crypto.randomUUID(),
      storyId: id,
      title: `Chapitre ${order}`,
      content: '',
      order,
      updatedAt: Date.now(),
    };
    await db.chapters.add(chapter);
    router.push(`/stories/${id}/chapters/${chapter.id}?edit`);
  };

  const deleteStory = async () => {
    // Supprime l'histoire et tout ce qui lui est rattaché, en une seule opération
    await db.transaction('rw', [db.stories, db.chapters, db.trackers], async () => {
      await db.chapters.where('storyId').equals(id).delete();
      await db.trackers.where('storyId').equals(id).delete();
      await db.stories.delete(id);
    });
    router.push('/stories', 'back', 'pop');
  };

  const confirmDelete = () => {
    presentAlert({
      header: 'Supprimer ce journal ?',
      message: 'Ses chapitres et ses trackers seront aussi supprimés. Cette action est définitive.',
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        { text: 'Supprimer', role: 'destructive', handler: deleteStory },
      ],
    });
  };

  // Le guide est en lecture seule : pas de menu d'options ni d'ajout de chapitre
  const readOnly = id === GUIDE_ID;

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="detail-toolbar">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/stories" text="" icon={caretBack} />
          </IonButtons>
          {!readOnly && (
            <>
              <IonButtons slot="end">
                <IonButton id="story-options" aria-label="Plus d'options" color="dark">
                  <IonIcon slot="icon-only" icon={ellipsisVertical} />
                </IonButton>
              </IonButtons>
              {/* S'ouvre au clic sur le bouton dont l'id correspond à trigger */}
              <IonPopover className="options-menu" trigger="story-options" dismissOnSelect>
                <IonList lines="none">
                  <IonItem button detail={false} onClick={() => setIsEditOpen(true)}>
                    <IonLabel>Éditer</IonLabel>
                  </IonItem>
                  <IonItem button detail={false} onClick={confirmDelete}>
                    <IonLabel>Supprimer</IonLabel>
                  </IonItem>
                  {/* DEV : brouillon du guide, à retirer avant la mise en production */}
                  {id === GUIDE_DRAFT_ID && (
                    <IonItem
                      button
                      detail={false}
                      onClick={async () => {
                        await copyGuideContents();
                        presentToast({ message: 'GUIDE_CONTENTS copié', duration: 2000 });
                      }}
                    >
                      <IonLabel>Copier (GUIDE_CONTENTS)</IonLabel>
                    </IonItem>
                  )}
                </IonList>
              </IonPopover>
            </>
          )}
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding reading-content">
        {/* DEV : brouillon du guide, à retirer avant la mise en production */}
        {id === GUIDE_DRAFT_ID && (
          <IonCard color="warning" className="draft-warning">
            <IonCardContent>
              <IonIcon icon={warningOutline} /> <strong>Contenu de développement :</strong> Ce journal sert à
              rédiger le guide. Il n'est utile qu'aux développeurs. MERCI DE L'IGNORER.
            </IonCardContent>
          </IonCard>
        )}
        <h1 className="story-title">{story?.title}</h1>
        {story?.description && (
          <>
            <p className="indications">Résumé</p>
            <p className="text-italic story-description">{story.description}</p>
          </>
        )}

        <div className="chapters-header">
          <div className="chapters-title">
            <h2>Derniers chapitres</h2>
            {!readOnly && (
              <IonButton
                fill="clear"
                color="dark"
                aria-label={descending ? 'Afficher par ordre croissant' : 'Afficher par ordre décroissant'}
                onClick={toggleOrder}
              >
                <IonIcon slot="icon-only" icon={swapVertical} />
              </IonButton>
            )}
          </div>
          {!readOnly && (
            <IonButton fill="clear" aria-label="Nouveau chapitre" onClick={addChapter}>
              <IonIcon slot="icon-only" icon={add} className="add-icon" />
            </IonButton>
          )}
        </div>
        <ChaptersListContainer chapters={chapters} readOnly={readOnly} descending={descending} />
      </IonContent>

      <NewStoryModal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} story={story} />
    </IonPage>
  );
};

export default StoryDetail;
