import { useState } from 'react';
import { IonButton, IonCol, IonIcon, IonItem, IonLabel, IonList, IonNote, IonRow } from '@ionic/react';
import { book, caretDown, caretUp, dice } from 'ionicons/icons';
import type { Oracle } from '../models';
import './OracleDetails.css';

interface OracleDetailsProps {
  oracle: Oracle;
  onInsert?: (text: string, source: string) => void;
}

// Tirage pondéré : une entrée de poids 2 a deux fois plus de chances de sortir
function rollOracle(oracle: Oracle): string {
  const total = oracle.entries.reduce((sum, entry) => sum + entry.weight, 0);
  let roll = Math.random() * total;
  const entry = oracle.entries.find((entry) => (roll -= entry.weight) < 0);
  return entry ? entry.text : '';
}

const OracleDetails: React.FC<OracleDetailsProps> = ({ oracle, onInsert }) => {
  const [expanded, setExpanded] = useState(false);
  // Premier tirage effectué dès l'ouverture
  const [result, setResult] = useState(() => rollOracle(oracle));

  return (
    <>
      <h1 className="oracle-title">{oracle.name}</h1>
      <IonButton className="oracle-options-toggle" fill="clear" size="small" onClick={() => setExpanded(!expanded)}>
        <IonIcon slot="start" icon={expanded ? caretUp : caretDown} />
        {expanded ? 'Fermer' : `Liste des options (${oracle.entries.length})`}
      </IonButton>
      {expanded && (
        <IonList lines="none">
          {oracle.entries.map((entry, index) => (
            <IonItem key={entry.text}>
              <IonNote slot="start">{index + 1}</IonNote>
              <IonLabel className="ion-text-wrap">{entry.text}</IonLabel>
            </IonItem>
          ))}
        </IonList>
      )}
      <p className="indications oracle-result-label">Résultat</p>
      <p className="oracle-result">{result}</p>
      <IonRow>
        <IonCol>
          <IonButton expand="block" className="button-secondary" onClick={() => setResult(rollOracle(oracle))}>
            Relancer
            <IonIcon slot="end" icon={dice} />
          </IonButton>
        </IonCol>
        {onInsert && (
          <IonCol>
            <IonButton expand="block" className="button-primary" onClick={() => onInsert(result, oracle.name)}>
              Ajouter
              <IonIcon slot="end" icon={book} />
            </IonButton>
          </IonCol>
        )}
      </IonRow>
    </>
  );
};

export default OracleDetails;
