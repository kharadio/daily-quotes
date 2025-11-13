// src/services/StorageService.ts
import { Storage } from '@capacitor/storage';
import { Quote } from '../data/quotes';

const FAVORITES_KEY = 'favorite_quotes';

export class StorageService {
  static async getFavorites(): Promise<Quote[]> {
    try {
      const { value } = await Storage.get({ key: FAVORITES_KEY });
      return value ? JSON.parse(value) : [];
    } catch (error) {
      console.error('Error getting favorites:', error);
      return [];
    }
  }

  static async addFavorite(quote: Quote): Promise<void> {
    try {
      const favorites = await this.getFavorites();
      const exists = favorites.some(fav => fav.id === quote.id);
      
      if (!exists) {
        favorites.push(quote);
        await Storage.set({
          key: FAVORITES_KEY,
          value: JSON.stringify(favorites)
        });
      }
    } catch (error) {
      console.error('Error adding favorite:', error);
      throw error;
    }
  }

  static async removeFavorite(quoteId: number): Promise<void> {
    try {
      const favorites = await this.getFavorites();
      const filtered = favorites.filter(fav => fav.id !== quoteId);
      
      await Storage.set({
        key: FAVORITES_KEY,
        value: JSON.stringify(filtered)
      });
    } catch (error) {
      console.error('Error removing favorite:', error);
      throw error;
    }
  }

  static async isFavorite(quoteId: number): Promise<boolean> {
    try {
      const favorites = await this.getFavorites();
      return favorites.some(fav => fav.id === quoteId);
    } catch (error) {
      console.error('Error checking favorite:', error);
      return false;
    }
  }
}