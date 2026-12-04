import { IonButton, IonContent, IonIcon, IonImg, IonPage } from '@ionic/react';
import { add } from 'ionicons/icons';
import { useLiveQuery } from 'dexie-react-hooks';
import './Homepage.css';
import StoriesListContainer from '../components/StoriesListContainer';
import { db } from '../db';
import { useState } from 'react';
import NewStoryModal from '../components/NewStoryModal';
import logo from '../assets/logo.png';

const Homepage: React.FC = () => {
  // -> Relit la table à chaque modification de la base
  const stories = useLiveQuery(() => db.stories.orderBy('updatedAt').reverse().toArray()) ?? [];

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <IonPage>
      <IonContent className="ion-padding">
        <div className="wave-banner home-banner">
          <IonImg className="home-logo" src={logo} alt="Lanternquill" />
        </div>

        <div className="home-header">
          <h1 className="main-title">Journaux</h1>
          <IonButton fill="clear" aria-label="Nouveau journal" onClick={() => setIsModalOpen(true)}>
            <IonIcon slot="icon-only" icon={add} className="add-icon" />
          </IonButton>
        </div>

        <StoriesListContainer stories={stories} />
      </IonContent>

      <NewStoryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

    </IonPage>
  );
};

export default Homepage;
