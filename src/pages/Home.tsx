// src/pages/Home.tsx
import React, { useState, useEffect } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonIcon,
  IonFab,
  IonFabButton,
  useIonToast
} from '@ionic/react';
import { refresh, heart } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import QuoteCard from '../components/QuoteCard.tsx';
import { quotes, Quote } from '../data/quotes.ts';
import { StorageService } from '../services/StorageService.ts';
import './Home.css';

const Home: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState<Quote>(quotes[0]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [usedQuotes, setUsedQuotes] = useState<number[]>([]);
  const [present] = useIonToast();
  const history = useHistory();

  useEffect(() => {
    checkFavoriteStatus();
  }, [currentQuote]);

  const checkFavoriteStatus = async () => {
    const status = await StorageService.isFavorite(currentQuote.id);
    setIsFavorite(status);
  };

  const getRandomQuote = () => {
    if (usedQuotes.length >= quotes.length - 1) {
      setUsedQuotes([]);
    }

    let newQuote: Quote;
    let attempts = 0;
    const maxAttempts = 50;

    do {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      newQuote = quotes[randomIndex];
      attempts++;
    } while (
      (usedQuotes.includes(newQuote.id) || newQuote.id === currentQuote.id) &&
      attempts < maxAttempts
    );

    setCurrentQuote(newQuote);
    setUsedQuotes([...usedQuotes, newQuote.id]);
  };

  const handleToggleFavorite = async () => {
    try {
      if (isFavorite) {
        await StorageService.removeFavorite(currentQuote.id);
        present({
          message: 'Đã xóa khỏi yêu thích',
          duration: 1500,
          color: 'warning'
        });
      } else {
        await StorageService.addFavorite(currentQuote);
        present({
          message: 'Đã thêm vào yêu thích ❤️',
          duration: 1500,
          color: 'success'
        });
      }
      setIsFavorite(!isFavorite);
    } catch (error) {
      present({
        message: 'Có lỗi xảy ra',
        duration: 1500,
        color: 'danger'
      });
    }
  };

  const goToFavorites = () => {
    history.push('/favorites');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Danh Ngôn Hàng Ngày</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen className="home-content">
        <div className="quote-container">
          <div className="header-section">
            <h2 className="page-title">✨ Quote của bạn hôm nay</h2>
            <p className="page-subtitle">Hãy để những lời động viên này truyền cảm hứng cho bạn</p>
          </div>

          <QuoteCard
            quote={currentQuote}
            isFavorite={isFavorite}
            onToggleFavorite={handleToggleFavorite}
          />

          <div className="button-container">
            <IonButton
              expand="block"
              size="large"
              onClick={getRandomQuote}
              className="new-quote-button"
            >
              <IonIcon slot="start" icon={refresh} />
              Quote Mới
            </IonButton>
          </div>
        </div>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton color="danger" onClick={goToFavorites}>
            <IonIcon icon={heart} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Home;