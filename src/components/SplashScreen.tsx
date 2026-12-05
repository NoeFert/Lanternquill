import { IonImg } from '@ionic/react';
import { useEffect, useState } from 'react';
import logo from '../assets/logo.png';
import './SplashScreen.css';

// Durée totale, fondu de sortie compris (voir l'animation dans SplashScreen.css)
const DURATION = 1600;

// Écran affiché par-dessus l'app à son ouverture, puis retiré
const SplashScreen: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), DURATION);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="splash-screen">
      <IonImg className="splash-logo" src={logo} alt="Lanternquill" />
    </div>
  );
};

export default SplashScreen;
