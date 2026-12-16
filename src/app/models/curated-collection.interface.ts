export interface ICuratedCollection {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  fact: string;          // «почему это тебе»
  itemIds: string[];     // id медиа из коллекции пользователя
  type: 'actor' | 'decade' | 'duration' | 'mood' | 'custom';
}