import React from 'react';
import {
  IonCard,
  IonCardContent,
  IonIcon,
  IonButton
} from '@ionic/react';
import { heart, heartOutline, trashOutline } from 'ionicons/icons';
import { Quote } from '../data/quotes';
import './QuoteCard.css';

interface QuoteCardProps {
  quote: Quote;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onDelete?: () => void;
  showDelete?: boolean;
}

const QuoteCard: React.FC<QuoteCardProps> = ({
  quote,
  isFavorite,
  onToggleFavorite,
  onDelete,
  showDelete = false
}) => {
  return (
    <IonCard className="quote-card">
      <IonCardContent>
        <div className="quote-content">
          <p className="quote-text">"{quote.text}"</p>
          <p className="quote-author">— {quote.author}</p>
        </div>
        
        <div className="quote-actions">
          <IonButton
            fill="clear"
            size="large"
            onClick={onToggleFavorite}
            className="favorite-button"
          >
            <IonIcon
              icon={isFavorite ? heart : heartOutline}
              color={isFavorite ? 'danger' : 'medium'}
              className={isFavorite ? 'heart-animation' : ''}
            />
          </IonButton>
          
          {showDelete && (
            <IonButton
              fill="clear"
              size="large"
              onClick={onDelete}
              color="danger"
            >
              <IonIcon icon={trashOutline} />
            </IonButton>
          )}
        </div>
      </IonCardContent>
    </IonCard>
  );
};

export default QuoteCard;