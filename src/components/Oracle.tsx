import { IonCard, IonCardContent } from '@ionic/react';
import { categoryStyle, type Oracle as OracleModel } from '../models';
import FavoriteButton from './FavoriteButton';
import './Oracle.css';

interface ContainerProps {
  oracle: OracleModel;
  favorite: boolean;
  onOpen: () => void;
}

const Oracle: React.FC<ContainerProps> = ({ oracle, favorite, onOpen }) => (
  <IonCard className="oracle-card" style={categoryStyle(oracle.category)} onClick={onOpen}>
    <FavoriteButton oracleId={oracle.id} favorite={favorite} />
    <IonCardContent>{oracle.name}</IonCardContent>
  </IonCard>
);

export default Oracle;
