// src/pages/Favorites.tsx
import React, { useState, useEffect } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonBackButton,
  IonButtons,
  IonIcon,
  useIonToast,
  IonRefresher,
  IonRefresherContent,
  RefresherEventDetail
} from '@ionic/react';
import { heartDislike } from 'ionicons/icons';
import QuoteCard from '../components/QuoteCard.tsx';
import { Quote } from '../data/quotes.ts';
import { StorageService } from '../services/StorageService.ts';
import './Favorites.css';

const Favorites: React.FC = () => {
  const [favorites, setFavorites] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [present] = useIonToast();

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const favs = await StorageService.getFavorites();
      setFavorites(favs);
    } catch (error) {
      present({
        message: 'Không thể tải danh sách yêu thích',
        duration: 2000,
        color: 'danger'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (quote: Quote) => {
    try {
      await StorageService.removeFavorite(quote.id);
      setFavorites(favorites.filter(fav => fav.id !== quote.id));
      present({
        message: 'Đã xóa khỏi yêu thích',
        duration: 1500,
        color: 'warning'
      });
    } catch (error) {
      present({
        message: 'Có lỗi xảy ra',
        duration: 1500,
        color: 'danger'
      });
    }
  };

  const handleRefresh = async (event: CustomEvent<RefresherEventDetail>) => {
    await loadFavorites();
    event.detail.complete();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="danger">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/" />
          </IonButtons>
          <IonTitle>Yêu Thích ❤️</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen className="favorites-content">
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent></IonRefresherContent>
        </IonRefresher>

        <div className="favorites-container">
          {loading ? (
            <div className="empty-state">
              <p>Đang tải...</p>
            </div>
          ) : favorites.length === 0 ? (
            <div className="empty-state">
              <IonIcon icon={heartDislike} className="empty-icon" />
              <h2>Chưa có danh ngôn yêu thích</h2>
              <p>Hãy thêm những danh ngôn bạn thích vào đây nhé!</p>
            </div>
          ) : (
            <>
              <div className="favorites-header">
                <h3>Bạn có {favorites.length} danh ngôn yêu thích</h3>
              </div>
              <div className="favorites-list">
                {favorites.map((quote, index) => (
                  <div key={quote.id} className="favorite-item" style={{animationDelay: `${index * 0.1}s`}}>
                    <QuoteCard
                      quote={quote}
                      isFavorite={true}
                      onToggleFavorite={() => handleRemoveFavorite(quote)}
                      onDelete={() => handleRemoveFavorite(quote)}
                      showDelete={true}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Favorites;