import { ICuratedCollection } from './../curated-collection.interface';
import { ICuratedCollectionItems } from './../curated-collection-items.interface';
import { MEDIA_MOCKS } from './media.mocks';

export const CURATED_MOCKS: ICuratedCollection[] = 
[
  {
    "id": "space-survival",
    "title": "Космос, из которого не хочется возвращаться",
    "description": "Фильмы, где космос — не декорация, а полноценный персонаж: холодный, опасный и бесконечно притягательный.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNjEzYjJmNzgtNDkwNy00MTQ4LTlmMWMtNzA4YjE2NjI0ZDg4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты добавил «Аполлон 13» и «Интерстеллар» — значит, тебе близка тема выживания в безвоздушном пространстве.",
    "itemIds": ["f4a18946-b6a6-5658-8a9c-22bae9e43d31", "8c3e794a-ebc6-5c50-84b8-649955c52e70", "e2dd2368-c813-5d61-9467-3dc30eb00aa1", "38389ec8-2c53-5ae8-93ff-6efa34d26a4d", "f1071537-951d-53e9-883a-0d77743f4eea"],
    "type": "mood"
  },
  {
    "id": "star-wars-saga",
    "title": "Звёздные войны: полная сага",
    "description": "Все эпизоды, которые у тебя есть, в хронологическом порядке — от «Скрытой угрозы» до «Возвращения джедая».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BOTA5NjhiOTAtZWM0ZC00MWNhLThiMzEtZDFkOTk2OTU1ZDJkXkEyXkFqcGdeQXVyMTA4NDI1NTQx._V1_FMjpg_UX1000_.jpg",
    "fact": "В твоей коллекции 6 эпизодов саги — это готовый марафон на выходные.",
    "itemIds": ["e2dd2368-c813-5d61-9467-3dc30eb00aa1", "38389ec8-2c53-5ae8-93ff-6efa34d26a4d", "f1071537-951d-53e9-883a-0d77743f4eea", "681ecc6e-d6ab-5cc4-aeb4-ded3d88fa004", "2c616015-11a8-52a0-aa24-7a32fd6f3469", "5fea96d8-9ef1-54fc-834e-d52bae3c7393"],
    "type": "custom"
  },
  {
    "id": "matrix-trilogy",
    "title": "Матрица: красная таблетка",
    "description": "Трилогия, которая изменила язык боевика. Философия, спецэффекты и Киану Ривз в чёрном плаще.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть все три части — можно устроить марафон «Матрицы» за один вечер.",
    "itemIds": ["8d979f89-2762-5566-9a07-37248a8275e3", "f4430883-1781-5d1e-b7b0-c7c534807d51", "f1c3e166-4886-5e6f-a557-c28782e9c4c3"],
    "type": "custom"
  },
  {
    "id": "die-hard-evening",
    "title": "Крепкий орешек: вечер с Брюсом Уиллисом",
    "description": "Один из лучших боевиков всех времён — и его продолжения, которые не стыдно пересматривать.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BZjRlNDUxZjAtMzk4ZC00NmM2LWE0YjAtYzM5YjY2MjY3YzQzXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    "fact": "«Крепкий орешек» — эталон жанра, а у тебя есть ещё и «Последний бойскаут» с тем же Уиллисом.",
    "itemIds": ["cfc94c4a-fb08-505b-b335-d42677b6841b", "f44ef6eb-c077-5e2b-9347-609c791a2092", "943361eb-24d6-5fc0-874a-938c9898b716"],
    "type": "actor"
  },
  {
    "id": "arnold-action",
    "title": "Арнольд Шварценеггер: эпоха больших мышц",
    "description": "Боевики, на которых выросло поколение VHS. Стрельба, one-liners и харизма железного Арни.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BZWI0YjI4YjAtYzE5Yy00YjVhLTk4YjAtYjY5NzY5NzY5NzY5XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    "fact": "В твоей коллекции несколько фильмов с Арни — от «Правдивой лжи» до «Стирателя».",
    "itemIds": ["d2c9faea-97ca-5018-b509-ee862420350a", "fb4bd2bf-fb04-5066-afc7-14c2c69d88b8", "481317ae-2379-597b-992d-13c443a30467", "6b649844-5cc0-512b-a85e-4d5cba1d9511"],
    "type": "actor"
  },
  {
    "id": "stallone-80s",
    "title": "Сильвестр Сталлоне: кулаки и сердце",
    "description": "От «Кикбоксера» до «Специалиста» — Сталлоне в лучшие годы: драки, погони и немного драмы.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты собрал несколько фильмов со Сталлоне — это отличный повод для ретроспективы.",
    "itemIds": ["54f6a495-cef2-5a68-9ea6-0e7687f05ae8", "c6fc1965-3d23-5fd1-87ec-a3e3163f2e7d", "6b649844-5cc0-512b-a85e-4d5cba1d9511", "ca689f34-05f9-5a81-af1f-abc3fb9adf97"],
    "type": "actor"
  },
  {
    "id": "bruce-willis",
    "title": "Брюс Уиллис: от полицейского до психопата",
    "description": "Амплуа Уиллиса — от крутого копа до смертельно опасного противника. Шесть фильмов, шесть граней.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BZjRlNDUxZjAtMzk4ZC00NmM2LWE0YjAtYzM5YjY2MjY3YzQzXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть и «Крепкий орешек», и «Шакал», и «Последний бойскаут» — три разных Уиллиса.",
    "itemIds": ["cfc94c4a-fb08-505b-b335-d42677b6841b", "ba35623e-c174-5dd5-ba58-158b1702b4b8", "f44ef6eb-c077-5e2b-9347-609c791a2092", "6b649844-5cc0-512b-a85e-4d5cba1d9511"],
    "type": "actor"
  },
  {
    "id": "tom-cruise",
    "title": "Том Круз: миссия выполнима",
    "description": "От «Миссия невыполнима» до «Рокового рейса» — Круз в лучших ролях: бег, погони и сломанные рёбра.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BOTc2Nzg3NjYtYjY5Ny00YjVhLTk4YjAtYjY5NzY5NzY5NzY5XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции несколько фильмов с Крузом — от классики 90-х до новых релизов.",
    "itemIds": ["bd4f1ec4-bca5-5085-9408-e9250f5b9d9f", "b94a282e-3ee1-535a-a302-fb801c8b2ee4", "d2c9faea-97ca-5018-b509-ee862420350a", "8c3e794a-ebc6-5c50-84b8-649955c52e70"],
    "type": "actor"
  },
  {
    "id": "denzel-washington",
    "title": "Дензел Вашингтон: тяжёлый взгляд",
    "description": "Дензел в ролях, где он играет людей на грани — от тренера до детектива.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Виртуозность» и «Штурм Белого дома» — два разных Дензела.",
    "itemIds": ["d45f8dfa-95e5-548c-9cef-ad5848033356", "4aba5cad-9ed5-53c0-80e5-1cc2fca90cd7", "97c4673c-87bd-5a86-b377-1c97ee76ea40", "d0b3513b-4d6a-5481-97a5-945a76a51c57"],
    "type": "actor"
  },
  {
    "id": "al-pacino",
    "title": "Аль Пачино: крик и шёпот",
    "description": "От «Схватки» до «Адвоката дьявола» — Пачино в ролях, где он либо кричит, либо молчит громче слов.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции несколько фильмов с Пачино — от криминальной драмы до мистического триллера.",
    "itemIds": ["61aebf10-b6fa-52bc-82d9-21f2fbe4a16e", "e33ade56-1121-507e-87e5-fed781b27ec6", "de93a71a-6bbb-5cc2-b98f-99e18bd4bbe5", "61aebf10-b6fa-52bc-82d9-21f2fbe4a16e"],
    "type": "actor"
  },
  {
    "id": "robert-de-niro",
    "title": "Роберт Де Ниро: брутальная классика",
    "description": "Де Ниро в фильмах, где он либо гангстер, либо коп, либо и то и другое сразу.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Схватка», «Казино» и «Однажды в Америке» — три кита с Де Ниро.",
    "itemIds": ["61aebf10-b6fa-52bc-82d9-21f2fbe4a16e", "92d96677-64a5-577e-9e8f-00dc4f14b0ab", "26cf431b-0dc0-531b-b5e2-41e41e10d314", "27c62cf8-21f1-52fe-927e-21800c091573"],
    "type": "actor"
  },
  {
    "id": "jack-nicholson",
    "title": "Джек Николсон: ухмылка дьявола",
    "description": "Николсон в ролях, где он либо обаятелен, либо смертельно опасен — обычно одновременно.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "«Сияние», «Лучше не бывает» и «Отступники» — три разных Николсона.",
    "itemIds": ["eaf461ff-cbda-5500-8faa-80ab30534bcc", "de93a71a-6bbb-5cc2-b98f-99e18bd4bbe5", "e33ade56-1121-507e-87e5-fed781b27ec6"],
    "type": "actor"
  },
  {
    "id": "morgan-freeman",
    "title": "Морган Фриман: голос разума",
    "description": "Фриман в ролях, где он либо ведёт за собой, либо спасает — от «Побега» до «Схватки».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Побег из Шоушенка», «Схватка» и «Особь» — три грани Фримана.",
    "itemIds": ["67d4aec5-a84b-598d-99bf-770d9211ea52", "61aebf10-b6fa-52bc-82d9-21f2fbe4a16e", "85c04581-5356-53c4-a7f9-eb212ce9f14e", "d0b3513b-4d6a-5481-97a5-945a76a51c57"],
    "type": "actor"
  },
  {
    "id": "kevin-costner",
    "title": "Кевин Костнер: герой вестерна и не только",
    "description": "Костнер в ролях, где он либо шериф, либо преступник, либо просто человек с принципами.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Телохранитель», «Робин Гуд» и «Почтальон» — три ипостаси Костнера.",
    "itemIds": ["a390729e-3dd7-56e8-80eb-6b222474a879", "313058c8-d19b-52a7-b67d-3b98288baf1d", "c6fc1965-3d23-5fd1-87ec-a3e3163f2e7d"],
    "type": "actor"
  },
  {
    "id": "keanu-reeves",
    "title": "Киану Ривз: от Нео до Джонни Мнемоника",
    "description": "Киану в ролях, где он либо спасает мир, либо пытается понять, что реально.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Матрица», «Джонни Мнемоник» и «Константин» — три разные ипостаси Киану.",
    "itemIds": ["8d979f89-2762-5566-9a07-37248a8275e3", "5189c29a-6227-5a52-bc2d-04815ce1b3c3", "cd36352b-a88b-5f38-b844-f4e066db3975"],
    "type": "actor"
  },
  {
    "id": "martin-scorsese",
    "title": "Мартин Скорсезе: криминальная Америка",
    "description": "Скорсезе в лучших фильмах о гангстерах, cops и людях, которые балансируют на грани.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Казино», «Отступники» и «Однажды в Америке» — три фильма Скорсезе.",
    "itemIds": ["92d96677-64a5-577e-9e8f-00dc4f14b0ab", "de93a71a-6bbb-5cc2-b98f-99e18bd4bbe5", "26cf431b-0dc0-531b-b5e2-41e41e10d314"],
    "type": "custom"
  },
  {
    "id": "david-fincher",
    "title": "Дэвид Финчер: холодный ум",
    "description": "Финчер в фильмах, где всё не то, чем кажется — от «Бойцовского клуба» до «Загадочной истории Бенджамина Баттона».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Бойцовский клуб», «Семь» и «Социальная сеть» — три фильма Финчера.",
    "itemIds": ["9fa0adaf-8f2d-5b4d-88bf-0a12cbc2612a", "50ad3446-7773-593e-97aa-6a3ddc71448b", "eaf461ff-cbda-5500-8faa-80ab30534bcc"],
    "type": "custom"
  },
  {
    "id": "ridley-scott",
    "title": "Ридли Скотт: от космоса до Рима",
    "description": "Скотт в лучших фильмах — от «Чужого» до «Гладиатора».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Бегущий по лезвию 2049» (продолжение) и «Ганнибал» — два фильма Ридли Скотта.",
    "itemIds": ["3f80fad2-d229-5ee4-85b0-723915f071e0", "e33ade56-1121-507e-87e5-fed781b27ec6"],
    "type": "custom"
  },
  {
    "id": "james-cameron",
    "title": "Джеймс Кэмерон: технологии и сердце",
    "description": "Кэмерон в фильмах, где спецэффекты не заменяют историю — от «Терминатора» до «Аватара».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Титаник», «Правдивая ложь» и «Чужие» — три фильма Кэмерона.",
    "itemIds": ["d2c9faea-97ca-5018-b509-ee862420350a", "85c04581-5356-53c4-a7f9-eb212ce9f14e", "d45f8dfa-95e5-548c-9cef-ad5848033356"],
    "type": "custom"
  },
  {
    "id": "steven-spielberg",
    "title": "Стивен Спилберг: большое кино",
    "description": "Спилберг в фильмах, которые сформировали массовую культуру — от «Парка Юрского периода» до «Списка Шиндлера».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Список Шиндлера», «Спасти рядового Райана» и «Особое мнение» — три фильма Спилберга.",
    "itemIds": ["7baf0fdb-8d3b-5669-b26b-61d9c5c8b51c", "67d4aec5-a84b-598d-99bf-770d9211ea52", "a9f94ade-c8ac-5f5b-900c-9ced667b9d50"],
    "type": "custom"
  },
  {
    "id": "tony-scott",
    "title": "Тони Скотт: визуальный стиль",
    "description": "Скотт в фильмах, где картинка важнее слов — от «Лучшего стрелка» до «Врага государства».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Багровый прилив» и «Последний бойскаут» — два фильма Тони Скотта.",
    "itemIds": ["f44ef6eb-c077-5e2b-9347-609c791a2092", "97c4673c-87bd-5a86-b377-1c97ee76ea40"],
    "type": "custom"
  },
  {
    "id": "crime-drama",
    "title": "Криминальная драма: большие парни",
    "description": "Фильмы о гангстерах, копах и людях, которые выбирают не ту сторону закона.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты собрал внушительную коллекцию криминальных драм — от «Казино» до «Отступников».",
    "itemIds": ["92d96677-64a5-577e-9e8f-00dc4f14b0ab", "de93a71a-6bbb-5cc2-b98f-99e18bd4bbe5", "26cf431b-0dc0-531b-b5e2-41e41e10d314", "27c62cf8-21f1-52fe-927e-21800c091573", "61aebf10-b6fa-52bc-82d9-21f2fbe4a16e"],
    "type": "mood"
  },
  {
    "id": "action-90s",
    "title": "Боевики 90-х: золотая эпоха",
    "description": "Взрывы, погони и one-liners — боевики, которые определили десятилетие.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В твоей коллекции десятки боевиков 90-х — это готовый марафон.",
    "itemIds": ["cfc94c4a-fb08-505b-b335-d42677b6841b", "d2c9faea-97ca-5018-b509-ee862420350a", "fb4bd2bf-fb04-5066-afc7-14c2c69d88b8", "c917a9cc-c9bb-5aa7-b25c-be340f8597a3", "ca689f34-05f9-5a81-af1f-abc3fb9adf97"],
    "type": "decade"
  },
  {
    "id": "comedy-90s",
    "title": "Комедии 90-х: от «Пирога» до «Дня сурка»",
    "description": "Лёгкие комедии, которые поднимают настроение — от «Американского пирога» до «Дня сурка».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя много комедий 90-х — от «Пирога» до «Большого Лебовски».",
    "itemIds": ["c2cf68dc-2be6-541d-9bdd-63362697198c", "a40287a8-35ef-5722-80b4-fa78042358c3", "a8255370-d4da-5950-b07f-32dcfc3e0cff", "ef20c760-0934-508a-8636-c8092ca25e67", "a4dce071-5afb-5539-96d9-38f6810c120e"],
    "type": "decade"
  },
  {
    "id": "mind-games",
    "title": "Игры разума: фильмы, которые обманывают",
    "description": "Фильмы, где реальность — не то, чем кажется: от «Матрицы» до «Острова проклятых».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты любишь фильмы с твистом — в коллекции их больше десятка.",
    "itemIds": ["8d979f89-2762-5566-9a07-37248a8275e3", "50ad3446-7773-593e-97aa-6a3ddc71448b", "9fa0adaf-8f2d-5b4d-88bf-0a12cbc2612a", "49c823cf-0151-586b-bdda-2c30ac775eef", "231d8a8b-fe4b-5af0-b0b9-cc126cb74182"],
    "type": "mood"
  },
  {
    "id": "based-on-true-story",
    "title": "Основано на реальных событиях",
    "description": "Фильмы, которые рассказывают реальные истории — от «Аполлона 13» до «Волка с Уолл-стрит».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNjEzYjJmNzgtNDkwNy00MTQ4LTlmMWMtNzA4YjE2NjI0ZDg4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции много фильмов по реальным событиям — от космоса до криминала.",
    "itemIds": ["f4a18946-b6a6-5658-8a9c-22bae9e43d31", "67d4aec5-a84b-598d-99bf-770d9211ea52", "7baf0fdb-8d3b-5669-b26b-61d9c5c8b51c", "533f36a6-985b-5631-a773-0b17dc6a32aa", "34acc1d8-4e99-57c8-87f7-6dec45b7bc9f"],
    "type": "custom"
  },
  {
    "id": "sports-motivation",
    "title": "Спорт и мотивация",
    "description": "Фильмы о спорте, где победа — не всегда главное.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Кикбоксер», «Малышка на миллион» и «Вспоминая титанов» — три спортивные драмы.",
    "itemIds": ["54f6a495-cef2-5a68-9ea6-0e7687f05ae8", "4aba5cad-9ed5-53c0-80e5-1cc2fca90cd7", "313058c8-d19b-52a7-b67d-3b98288baf1d"],
    "type": "mood"
  },
  {
    "id": "war-movies",
    "title": "Война: большие сражения",
    "description": "Фильмы о войне, где цена победы — человеческие жизни.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Спасти рядового Райана», «Перл-Харбор» и «Патриот» — три военных фильма.",
    "itemIds": ["67d4aec5-a84b-598d-99bf-770d9211ea52", "1b49ec48-b96f-50b4-8c39-80d5633783cb", "a9f94ade-c8ac-5f5b-900c-9ced667b9d50"],
    "type": "mood"
  },
  {
    "id": "courtroom-drama",
    "title": "Суд идёт: юридические драмы",
    "description": "Фильмы о суде, где слово — оружие, а правда — не всегда очевидна.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Несколько хороших парней», «Фирма» и «Игры дьявола» — три юридические драмы.",
    "itemIds": ["0b63c9c9-a498-5e1a-ade3-e0ff81ece09d", "6149fd18-a9ae-5208-83d5-310a838f4218", "e33ade56-1121-507e-87e5-fed781b27ec6"],
    "type": "mood"
  },
  {
    "id": "heist-movies",
    "title": "Ограбления: большие деньги",
    "description": "Фильмы об ограблениях, где либо всё идёт по плану, либо план летит к чёрту.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Одиннадцать друзей Оушена», «Ограбление по-итальянски» и «Схватка» — три фильма об ограблениях.",
    "itemIds": ["7e74ad44-f5dc-50fe-8e9e-091604893c5a", "61aebf10-b6fa-52bc-82d9-21f2fbe4a16e", "c917a9cc-c9bb-5aa7-b25c-be340f8597a3"],
    "type": "custom"
  },
  {
    "id": "cyberpunk",
    "title": "Киберпанк: будущее уже здесь",
    "description": "Фильмы о будущем, где технологии изменили всё — от «Матрицы» до «Бегущего по лезвию 2049».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты собрал несколько киберпанк-фильмов — от «Матрицы» до «Джонни Мнемоника».",
    "itemIds": ["8d979f89-2762-5566-9a07-37248a8275e3", "3f80fad2-d229-5ee4-85b0-723915f071e0", "5189c29a-6227-5a52-bc2d-04815ce1b3c3", "49c823cf-0151-586b-bdda-2c30ac775eef"],
    "type": "mood"
  },
  {
    "id": "horror-thriller",
    "title": "Хоррор и триллер: не включай свет",
    "description": "Фильмы, от которых стынет кровь — от «Сияния» до «Оно».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Сияние», «Оно» и «Остров проклятых» — триллеры, которые держат в напряжении.",
    "itemIds": ["eaf461ff-cbda-5500-8faa-80ab30534bcc", "50ad3446-7773-593e-97aa-6a3ddc71448b", "2722dffc-352d-5b7d-a2b5-cdf031915a07"],
    "type": "mood"
  },
  {
    "id": "sci-fi-classics",
    "title": "Научная фантастика: классика",
    "description": "Фильмы, которые определили жанр — от «Бегущего по лезвию» до «Матрицы».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты собрал классику научной фантастики — от «Матрицы» до «Бегущего по лезвию 2049».",
    "itemIds": ["8d979f89-2762-5566-9a07-37248a8275e3", "3f80fad2-d229-5ee4-85b0-723915f071e0", "e2dd2368-c813-5d61-9467-3dc30eb00aa1", "481317ae-2379-597b-992d-13c443a30467", "5189c29a-6227-5a52-bc2d-04815ce1b3c3"],
    "type": "mood"
  },
  {
    "id": "fantasy-adventure",
    "title": "Фэнтези и приключения",
    "description": "Фильмы о других мирах, где герои спасают мир — от «Властелина колец» до «Гарри Поттера».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Властелин колец», «Гарри Поттер» и «Хроники Нарнии» — три фэнтези-франшизы.",
    "itemIds": ["db35746c-cc4b-5d41-8a17-4b4571540810", "bd5af181-8b31-5a24-961c-3d0ce3a1251e", "c2c2b6c4-cb06-575f-bc21-71221eb1f18f", "76b424a2-1c51-5677-b1f7-2d93e73b5216"],
    "type": "mood"
  },
  {
    "id": "road-movies",
    "title": "Дорога зовёт: road movies",
    "description": "Фильмы о путешествиях, где важнее не пункт назначения, а путь.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Дорожное приключение», «На дороге» и «Зелёная книга» — три road movie.",
    "itemIds": ["77c19105-cd55-5af1-9c66-d29d9c3bbb95", "50d8412e-dbf0-5d7c-acb6-b9aa7d191714", "a390729e-3dd7-56e8-80eb-6b222474a879"],
    "type": "mood"
  },
  {
    "id": "coming-of-age",
    "title": "Взросление: истории о подростках",
    "description": "Фильмы о взрослении, где герои ищут себя — от «Общества мёртвых поэтов» до «Это Англия».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Общество мёртвых поэтов», «Это Англия» и «Бойцы» — три фильма о взрослении.",
    "itemIds": ["bdf17f36-d03b-5e2d-9faf-1eadaccffb81", "1d7b4333-74a0-531b-bb35-be6383c78a07", "5c237482-5f4e-569e-aa7e-93ff13d0f76c"],
    "type": "mood"
  },
  {
    "id": "based-on-book",
    "title": "Экранизации: книга vs фильм",
    "description": "Фильмы, снятые по книгам, где режиссёр либо следует букве, либо переворачивает всё с ног на голову.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты собрал экранизации — от «Властелина колец» до «Бойцовского клуба».",
    "itemIds": ["db35746c-cc4b-5d41-8a17-4b4571540810", "9fa0adaf-8f2d-5b4d-88bf-0a12cbc2612a", "67d4aec5-a84b-598d-99bf-770d9211ea52", "7baf0fdb-8d3b-5669-b26b-61d9c5c8b51c"],
    "type": "custom"
  },
  {
    "id": "christmas-movies",
    "title": "Рождественские фильмы",
    "description": "Фильмы, которые хочется пересматривать каждый декабрь — от «Один дома» до «Реальной любви».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Один дома», «Реальная любовь» и «Гринч» — три рождественских фильма.",
    "itemIds": ["73c516c0-acaa-5cd8-9f08-08e788bc932b", "a737f1b8-d03b-5894-9ade-73c59009f5ed", "a8255370-d4da-5950-b07f-32dcfc3e0cff"],
    "type": "mood"
  },
  {
    "id": "music-movies",
    "title": "Музыкальные фильмы",
    "description": "Фильмы о музыке и музыкантах — от «Дорз» до «Девушки из долины».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Дорз», «Девушка из долины» и «Рок-звезда» — три фильма о музыке.",
    "itemIds": ["34acc1d8-4e99-57c8-87f7-6dec45b7bc9f", "533f36a6-985b-5631-a773-0b17dc6a32aa", "aa690401-e25f-5461-b54e-137da0943904"],
    "type": "mood"
  },
  {
    "id": "space-vs-earth",
    "title": "Земля в опасности",
    "description": "Фильмы о катастрофах и спасении мира — от «Армагеддона» до «2012».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Армагеддон», «2012» и «Послезавтра» — три фильма-катастрофы.",
    "itemIds": ["dc48155f-e4ea-5109-ad60-e7fb43ecd073", "bb1769c1-11e4-5958-bc2b-d829cb44f993", "f4a18946-b6a6-5658-8a9c-22bae9e43d31"],
    "type": "mood"
  },
  {
    "id": "russian-cinema",
    "title": "Русское кино",
    "description": "Фильмы, снятые в России и СССР — от «Гитлер капут!» до «Самого лучшего фильма».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть несколько русских фильмов — от комедий до драмы.",
    "itemIds": ["4a371d34-ec51-5e27-8100-dbbc7409257c", "a0124612-884c-5d53-990b-669e610cad4d", "5cfb93d3-12ed-509d-81ac-38b8f9308614"],
    "type": "custom"
  },
  {
    "id": "long-movies",
    "title": "Долгие фильмы: на весь вечер",
    "description": "Фильмы, которые не спешат — от «Однажды в Америке» до «Властелина колец».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть фильмы длиннее 3 часов — идеально для неспешного вечера.",
    "itemIds": ["26cf431b-0dc0-531b-b5e2-41e41e10d314", "c2c2b6c4-cb06-575f-bc21-71221eb1f18f", "7baf0fdb-8d3b-5669-b26b-61d9c5c8b51c"],
    "type": "duration"
  },
  {
    "id": "short-movies",
    "title": "Короткие фильмы: на один вечер",
    "description": "Фильмы до 100 минут — когда хочется посмотреть что-то, но нет времени на эпик.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть много фильмов до 100 минут — идеально для буднего вечера.",
    "itemIds": ["c2cf68dc-2be6-541d-9bdd-63362697198c", "a40287a8-35ef-5722-80b4-fa78042358c3", "a8255370-d4da-5950-b07f-32dcfc3e0cff", "73c516c0-acaa-5cd8-9f08-08e788bc932b"],
    "type": "duration"
  },
  {
    "id": "friends-comfort",
    "title": "Друзья: уютный марафон",
    "description": "Ситком, который стал фоном для целого поколения. Пересматривать можно с любого места — и всегда будет смешно.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNDVkYjU0MzctMWRmZi00NTkxLTgwZWEtOWVhYjZlYjllYmU4XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты добавил «Друзей» в коллекцию — а рядом с ними отлично заходят «Как я встретил вашу маму» и «Теория Большого взрыва».",
    "itemIds": [
      "6e06b6d7-1088-51e0-beca-fa62f0ba8b73",
      "ff0b1407-4787-50c5-a17b-f5be1cbd2f88",
      "95b9f917-36cc-5a61-b2f5-8d8ef1cf00b5",
      "dd8dd945-3e45-5f27-8dbc-6c1cc31af0d3"
    ],
    "type": "mood"
  },
  {
    "id": "scrubs-medicine",
    "title": "Клиника: медицина с юмором",
    "description": "Врачи, интерны и пациенты — но главное не болезни, а люди. «Клиника» в компании других медицинских и рабочих сериалов.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMDI4YjY4NjktYjY5OS00YjVhLTk4YjAtYjY5NzY5NzY5NzY5XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    "fact": "«Клиника» — твой выбор, а рядом с ней отлично смотрятся «Король Квинса» и «Два с половиной человека».",
    "itemIds": [
      "dab1a71e-d145-5cb3-a5a6-f02c5ddb6eb5",
      "2888a533-1e80-5866-bdea-a990870ccc0c",
      "dd8dd945-3e45-5f27-8dbc-6c1cc31af0d3",
      "a8d3897a-60f4-559f-886f-e0cb43b461db"
    ],
    "type": "mood"
  },
  {
    "id": "the-wire-baltimore",
    "title": "Прослушка: Балтимор изнутри",
    "description": "Сериал, который изменил телевидение. Улицы, копы, политики и школа — всё связано, и никто не остаётся чистым.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "«Прослушка» — твой выбор, а рядом с ней — «The Corner» (тот же автор) и «Мы владеем этим городом».",
    "itemIds": [
      "a2510df3-7444-54da-9c1b-89f629e8420c",
      "476cd373-9fc1-5e2a-8c8c-f6b5dd88073b",
      "bfbfce4f-17fc-5530-8670-1cc3d6ce79a5",
      "9b6dbcc1-230b-5b07-bac8-adf2657eb59f"
    ],
    "type": "mood"
  },
  {
    "id": "nash-bridges-cop",
    "title": "Детектив Нэш Бриджес: коп из Сан-Франциско",
    "description": "Дон Джонсон в роли крутого копа, который работает по-своему. Плюс другие полицейские сериалы с характером.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "«Детектив Нэш Бриджес» — твой выбор, а рядом с ним — «Прослушка» и «Щит» (The Shield).",
    "itemIds": [
      "9d473e81-6b78-5b26-b350-94f0e4042e01",
      "e7c83045-cba5-5f20-994a-e6f132bd6fe6",
      "9b6dbcc1-230b-5b07-bac8-adf2657eb59f",
      "a2510df3-7444-54da-9c1b-89f629e8420c"
    ],
    "type": "mood"
  },
  {
    "id": "don-johnson",
    "title": "Дон Джонсон: от Майами до Нэша Бриджеса",
    "description": "Дон Джонсон в двух своих главных ролях — Сонни Крокетт и Нэш Бриджес. Плюс фильмы с его участием.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Полиция Майами» и «Детектив Нэш Бриджес» — две главные роли Дона Джонсона.",
    "itemIds": [
      "0c61998b-3a77-52ce-99d4-51f6ef5a8729",
      "9d473e81-6b78-5b26-b350-94f0e4042e01",
      "27c62cf8-21f1-52fe-927e-21800c091573",
      "566fe5e2-42cb-5873-a119-805ffa2d3bd5"
    ],
    "type": "actor"
  },
  {
    "id": "ryan-gosling",
    "title": "Райан Гослинг: от «Драйва» до «Барби»",
    "description": "Гослинг в лучших ролях — от «Драйва» до «Ла-Ла Ленда». Плюс сериалы с его участием.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Драйв» и «Ла-Ла Ленд» — два фильма с Гослингом, а также «Волк с Уолл-стрит» (эпизодическая роль).",
    "itemIds": [
      "4c2fe69a-b257-53aa-bfe0-f29a8fb346e1",
      "8c3e794a-ebc6-5c50-84b8-649955c52e70",
      "a9f94ade-c8ac-5f5b-900c-9ced667b9d50",
      "52b2d923-70e2-57f4-8542-104feba1c00b"
    ],
    "type": "actor"
  },
  {
    "id": "sitcoms-90s-00s",
    "title": "Ситкомы 90-х и 2000-х",
    "description": "Сериалы, которые поднимают настроение — от «Сайнфелда» до «Клиники».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNDVkYjU0MzctMWRmZi00NTkxLTgwZWEtOWVhYjZlYjllYmU4XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты собрал культовые ситкомы — от «Сайнфелда» до «Клиники».",
    "itemIds": [
      "dcd03c77-f643-5714-b767-ae9e1703343d",
      "6e06b6d7-1088-51e0-beca-fa62f0ba8b73",
      "dab1a71e-d145-5cb3-a5a6-f02c5ddb6eb5",
      "2888a533-1e80-5866-bdea-a990870ccc0c",
      "dd8dd945-3e45-5f27-8dbc-6c1cc31af0d3"
    ],
    "type": "decade"
  },
  {
    "id": "prestige-drama",
    "title": "Престижные драмы",
    "description": "Сериалы, которые изменили телевидение — от «Сопрано» до «Прослушки».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Сопрано», «Прослушка» и «Щит» — три кита престижной драмы.",
    "itemIds": [
      "0d8aa070-648c-51c4-b255-ad18cb150de7",
      "a2510df3-7444-54da-9c1b-89f629e8420c",
      "e7c83045-cba5-5f20-994a-e6f132bd6fe6",
      "491fa337-ceac-5570-9425-0ff8346829c0"
    ],
    "type": "mood"
  },
  {
    "id": "crime-series",
    "title": "Криминальные сериалы",
    "description": "Копы, бандиты и все, кто между ними — от «Прослушки» до «Сынов анархии».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты собрал внушительную коллекцию криминальных сериалов — от «Прослушки» до «Нарко».",
    "itemIds": [
      "a2510df3-7444-54da-9c1b-89f629e8420c",
      "e7c83045-cba5-5f20-994a-e6f132bd6fe6",
      "b17a726c-9755-5197-b4d7-1e450c3687c9",
      "3463088c-614e-585d-ad1b-32f96112d4e2"
    ],
    "type": "mood"
  },
  {
    "id": "sci-fi-series",
    "title": "Фантастические сериалы",
    "description": "Другие миры, технологии и загадки — от «Секретных материалов» до «Silo».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Секретные материалы», «Silo» и «Три тела» — три фантастических сериала.",
    "itemIds": [
      "9059dbd6-dea1-56af-9546-b917104acc00",
      "1895f1ca-0f16-5de7-b00d-2b2c34178e9a",
      "b256d967-4a46-5de9-beb5-3d611a5af374",
      "4faf95a0-5c49-541c-b3bb-3bfc89ace691"
    ],
    "type": "mood"
  },
  {
    "id": "series-about-work",
    "title": "Сериалы о работе",
    "description": "Офисы, больницы, студии — сериалы о том, как мы проводим половину жизни.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMDI4YjY4NjktYjY5OS00YjVhLTk4YjAtYjY5NzY5NzY5NzY5XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Клиника», «Кремниевая долина» и «Студия» — три сериала о работе.",
    "itemIds": [
      "dab1a71e-d145-5cb3-a5a6-f02c5ddb6eb5",
      "469d3476-4437-5c56-93d7-d16609f8efff",
      "b4b997f2-0176-5739-9c1c-223de8acee72",
      "e2bbf79b-d4b6-517a-a19f-c1ec28d536dc"
    ],
    "type": "mood"
  },
  {
    "id": "series-2000s",
    "title": "Сериалы 2000-х",
    "description": "Десятилетие, когда телевидение стало искусством — от «Клиники» до «Прослушки».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции много сериалов 2000-х — от «Клиники» до «Прослушки».",
    "itemIds": [
      "dab1a71e-d145-5cb3-a5a6-f02c5ddb6eb5",
      "a2510df3-7444-54da-9c1b-89f629e8420c",
      "e7c83045-cba5-5f20-994a-e6f132bd6fe6",
      "ff0b1407-4787-50c5-a17b-f5be1cbd2f88",
      "95b9f917-36cc-5a61-b2f5-8d8ef1cf00b5"
    ],
    "type": "decade"
  },
  {
    "id": "series-2010s",
    "title": "Сериалы 2010-х",
    "description": "Новая волна — от «Карточного домика» до «Мистера Робота».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Карточный домик», «Мистер Робот» и «Атланта» — три сериала 2010-х.",
    "itemIds": [
      "2e33ad7a-da60-5c15-b888-04bd16c56771",
      "3cc830e9-fad0-561e-a4b4-38e1f8e2a115",
      "7b572d41-193e-5496-941b-4757843f2d83",
      "469d3476-4437-5c56-93d7-d16609f8efff"
    ],
    "type": "decade"
  },
  {
    "id": "series-comfort",
    "title": "Сериалы для уюта",
    "description": "Тёплые, смешные, уютные — сериалы, которые хочется пересматривать.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNDVkYjU0MzctMWRmZi00NTkxLTgwZWEtOWVhYjZlYjllYmU4XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Друзья», «Клиника» и «Как я встретил вашу маму» — три уютных сериала.",
    "itemIds": [
      "6e06b6d7-1088-51e0-beca-fa62f0ba8b73",
      "dab1a71e-d145-5cb3-a5a6-f02c5ddb6eb5",
      "ff0b1407-4787-50c5-a17b-f5be1cbd2f88",
      "a8d3897a-60f4-559f-886f-e0cb43b461db"
    ],
    "type": "mood"
  }
];

export function getCuratedItems(id: string): ICuratedCollectionItems {
  const curator = CURATED_MOCKS.find(x => x.id == id);
  return {
    collectionId: id,
    items: MEDIA_MOCKS.filter((item) => curator?.itemIds.find(x=> x == item.id))
  };
}