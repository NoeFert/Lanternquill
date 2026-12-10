import { useState } from 'react';
import { IonButton, IonCol, IonContent, IonInput, IonModal, IonRow, IonTextarea } from '@ionic/react';
import { db } from '../db';
import type { Story } from '../models';
import './NewStoryModal.css';

interface NewStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  // Si une histoire est fournie, la modale passe en mode modification
  story?: Story;
}

const NewStoryModal: React.FC<NewStoryModalProps> = ({ isOpen, onClose, story }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // Pré-remplit les champs juste avant l'ouverture
  const fill = () => {
    setTitle(story?.title ?? '');
    setDescription(story?.description ?? '');
  };

  const close = () => {
    setTitle('');
    setDescription('');
    onClose();
  };

  const save = async () => {
    const now = Date.now();
    if (story) {
      await db.stories.update(story.id, {
        title: title.trim(),
        description: description.trim(),
        updatedAt: now,
      });
    } else {
      await db.stories.add({
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim(),
        createdAt: now,
        updatedAt: now,
      });
    }
    close();
  };

  return (
    <IonModal isOpen={isOpen} onWillPresent={fill} onDidDismiss={close}>
      <IonContent className="ion-padding">
        <h1 className="story-form-title">{story ? 'Modifier le journal' : 'Nouveau journal'}</h1>

        <p className="indications form-label">Titre</p>
        <IonInput
          className="form-field"
          aria-label="Titre"
          spellcheck
          autocorrect
          autocapitalize="sentences"
          placeholder="Titre de ton journal..."
          value={title}
          onIonInput={(e) => setTitle(e.detail.value ?? '')}
        />

        <p className="indications form-label">Résumé</p>
        <IonTextarea
          className="form-field text"
          aria-label="Résumé"
          spellcheck
          autocapitalize="sentences"
          autoGrow
          rows={4}
          placeholder="De quoi parle ton histoire ?"
          value={description}
          onIonInput={(e) => setDescription(e.detail.value ?? '')}
        />

        <IonRow className="story-form-buttons">
          <IonCol>
            <IonButton expand="block" className="button-secondary" onClick={close}>
              Annuler
            </IonButton>
          </IonCol>
          <IonCol>
            <IonButton expand="block" className="button-primary" onClick={save} disabled={!title.trim()}>
              {story ? 'Enregistrer' : 'Créer'}
            </IonButton>
          </IonCol>
        </IonRow>
      </IonContent>
    </IonModal>
  );
};

export default NewStoryModal;
