import { ICuratedCollection } from './../curated-collection.interface';
import { ICuratedCollectionItems } from './../curated-collection-items.interface';
import { MEDIA_MOCKS } from './media.mocks';

export const CURATED_MOCKS: ICuratedCollection[] = 
[
  {
    "id": "cruise",
    "title": "Лучшие фильмы с Томом Крузом",
    "description": "От «Лучшего стрелка» до «Миссии невыполнима» — Круз как жанр.",
    "coverUrl": "https://picsum.photos/seed/cruise/480/300",
    "fact": "В твоей коллекции 3 фильма с Крузом. Ты не смотрел ни одного из них дольше года.",
    "type": "actor",
    "itemIds": ["231d8a8b-fe4b-5af0-b0b9-cc126cb74182", "0b63c9c9-a498-5e1a-ade3-e0ff81ece09d", "bd4f1ec4-bca5-5085-9408-e9250f5b9d9f"]
  },
  {
    "id": "90s",
    "title": "Лучшее 90-х",
    "description": "Десятилетие, которое до сих пор задаёт тон.",
    "coverUrl": "https://picsum.photos/seed/90s/480/300",
    "fact": "У тебя 2 позиции из 90-х. Одна из них — «Город Бога» — лежит дольше всех.",
    "type": "decade",
    "itemIds": ["cfc94c4a-fb08-505b-b335-d42677b6841b", "9fa0adaf-8f2d-5b4d-88bf-0a12cbc2612a", "eaf461ff-cbda-5500-8faa-80ab30534bcc"]
  },
  {
    "id": "short",
    "title": "Коротко и по делу",
    "description": "До 120 минут — чтобы успеть до полуночи.",
    "coverUrl": "https://picsum.photos/seed/short/480/300",
    "fact": "3 позиции в твоём бэклоге короче 2 часов. Это твой самый быстрый путь к закрытию.",
    "type": "duration",
    "itemIds": ["1", "4", "12"]
  },
  {
    "id": "cozy",
    "title": "Уютное на вечер",
    "description": "Когда хочется тепла, а не напряжения.",
    "coverUrl": "https://picsum.photos/seed/cozy/480/300",
    "fact": "4 позиции ты сам тегировал как «уютное». Две из них — короткие.",
    "type": "mood",
    "itemIds": ["1", "4", "9", "12"]
  }
];

export function getCuratedItems(id: string): ICuratedCollectionItems {
  const curator = CURATED_MOCKS.find(x => x.id == id);
  return {
    collectionId: id,
    items: MEDIA_MOCKS.filter((item) => curator?.itemIds.find(x=> x == item.id))
  };
}