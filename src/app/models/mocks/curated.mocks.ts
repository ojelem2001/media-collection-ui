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
    "fact": "Ты добавил «Аполлон 13» и «Интерстеллар» — значит, тебе близка тема выживания в безвоздушном пространстве. А ещё в коллекции есть «Сквозь горизонт», «Прибытие», «Wing Commander» и «Проект „Аве Мария“».",
    "itemIds": ["f4a18946-b6a6-5658-8a9c-22bae9e43d31", "8c3e794a-ebc6-5c50-84b8-649955c52e70", "7f88e925-c8d5-5a5a-97d4-b5205049b23f", "dc48155f-e4ea-5109-ad60-e7fb43ecd073", "97c4673c-87bd-5a86-b377-1c97ee76ea40", "471b2827-2220-5f64-acbb-16ea33e0a426"],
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
    "itemIds": ["cfc94c4a-fb08-505b-b335-d42677b6841b", "f44ef6eb-c077-5e2b-9347-609c791a2092"],
    "type": "actor"
  },
  {
    "id": "arnold-action",
    "title": "Арнольд Шварценеггер: эпоха больших мышц",
    "description": "Боевики, на которых выросло поколение VHS. Стрельба, one-liners и харизма железного Арни.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BZWI0YjI4YjAtYzE5Yy00YjVhLTk4YjAtYjY5NzY5NzY5NzY5XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    "fact": "В твоей коллекции несколько фильмов с Арни — «Правдивая ложь», «Стиратель» и «Хищник».",
    "itemIds": ["d2c9faea-97ca-5018-b509-ee862420350a", "fb4bd2bf-fb04-5066-afc7-14c2c69d88b8", "481317ae-2379-597b-992d-13c443a30467"],
    "type": "actor"
  },
  {
    "id": "tom-cruise",
    "title": "Том Круз: миссия выполнима",
    "description": "Круз в лучших ролях: бег, погони и сломанные рёбра.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BOTc2Nzg3NjYtYjY5Ny00YjVhLTk4YjAtYjY5NzY5NzY5NzY5XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции два фильма с Крузом — классика 90-х и новый релиз.",
    "itemIds": ["bd4f1ec4-bca5-5085-9408-e9250f5b9d9f", "b94a282e-3ee1-535a-a302-fb801c8b2ee4"],
    "type": "actor"
  },
  {
    "id": "al-pacino",
    "title": "Аль Пачино: крик и шёпот",
    "description": "От «Схватки» до «Адвоката дьявола» — Пачино в ролях, где он либо кричит, либо молчит громче слов.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Схватка» и «Адвокат дьявола» с Пачино.",
    "itemIds": ["61aebf10-b6fa-52bc-82d9-21f2fbe4a16e", "e33ade56-1121-507e-87e5-fed781b27ec6"],
    "type": "actor"
  },
  {
    "id": "robert-de-niro",
    "title": "Роберт Де Ниро: брутальная классика",
    "description": "Де Ниро в фильмах, где он либо гангстер, либо коп, либо и то и другое сразу.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Схватка», «Казино» и «Однажды в Америке» — три кита с Де Ниро.",
    "itemIds": ["61aebf10-b6fa-52bc-82d9-21f2fbe4a16e", "92d96677-64a5-577e-9e8f-00dc4f14b0ab", "26cf431b-0dc0-531b-b5e2-41e41e10d314"],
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
    "id": "matt-damon",
    "title": "Мэтт Дэймон: от Борна до Марса",
    "description": "Дэймон в лучших ролях — от супершпиона до спасителя рядового Райана.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции семь фильмов с Дэймоном — от трилогии «Борна» до «Интерстеллара».",
    "itemIds": ["c9622fe8-46e4-5f66-9694-62998c8fafd5", "d536c187-a1ec-5876-852c-e1fa515697b0", "7d6ad8ae-13b1-5a55-8194-b815dce89eba", "67d4aec5-a84b-598d-99bf-770d9211ea52", "8c3e794a-ebc6-5c50-84b8-649955c52e70", "de93a71a-6bbb-5cc2-b98f-99e18bd4bbe5", "7e74ad44-f5dc-50fe-8e9e-091604893c5a"],
    "type": "actor"
  },
  {
    "id": "liam-neeson",
    "title": "Лиам Нисон: особый набор навыков",
    "description": "Нисон в ролях, где он либо спасает, либо мстит, либо ведёт за собой.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Заложница», «Список Шиндлера» и «Звёздные войны: Эпизод I» — три грани Нисона.",
    "itemIds": ["4dc17053-355e-59b7-8004-c405af3f4028", "7baf0fdb-8d3b-5669-b26b-61d9c5c8b51c", "e2dd2368-c813-5d61-9467-3dc30eb00aa1"],
    "type": "actor"
  },
  {
    "id": "mel-gibson",
    "title": "Мэл Гибсон: страсть и апокалипсис",
    "description": "Гибсон в ролях и режиссуре — от библейской драмы до кровавого апокалипсиса майя.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Страсти Христовы», «Апокалипто» и «Air America» — три фильма с Гибсоном.",
    "itemIds": ["dd8ed7fa-8a61-58f5-aeeb-b39cac0d5543", "42decbe2-402e-5869-a9f8-c6ccd252005f", "846a9d9d-3fa4-5616-bd61-09500af7c290"],
    "type": "actor"
  },
  {
    "id": "martin-scorsese",
    "title": "Мартин Скорсезе: криминальная Америка",
    "description": "Скорсезе в лучших фильмах о гангстерах, копах и людях, которые балансируют на грани.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Казино» и «Отступники» — два фильма Скорсезе.",
    "itemIds": ["92d96677-64a5-577e-9e8f-00dc4f14b0ab", "de93a71a-6bbb-5cc2-b98f-99e18bd4bbe5"],
    "type": "custom"
  },
  {
    "id": "david-fincher",
    "title": "Дэвид Финчер: холодный ум",
    "description": "Финчер в фильмах, где всё не то, чем кажется.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Бойцовский клуб» и «Остров проклятых» — два фильма Финчера.",
    "itemIds": ["9fa0adaf-8f2d-5b4d-88bf-0a12cbc2612a", "50ad3446-7773-593e-97aa-6a3ddc71448b"],
    "type": "custom"
  },
  {
    "id": "steven-spielberg",
    "title": "Стивен Спилберг: большое кино",
    "description": "Спилберг в фильмах, которые сформировали массовую культуру.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Список Шиндлера» и «Спасти рядового Райана» — два фильма Спилберга.",
    "itemIds": ["7baf0fdb-8d3b-5669-b26b-61d9c5c8b51c", "67d4aec5-a84b-598d-99bf-770d9211ea52"],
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
    "title": "Комедии 90-х",
    "description": "Лёгкие комедии, которые поднимают настроение.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя много комедий 90-х — от «Американского пирога» до «Офисного пространства».",
    "itemIds": ["c2cf68dc-2be6-541d-9bdd-63362697198c", "a40287a8-35ef-5722-80b4-fa78042358c3", "a8255370-d4da-5950-b07f-32dcfc3e0cff", "ef20c760-0934-508a-8636-c8092ca25e67"],
    "type": "decade"
  },
  {
    "id": "mind-games",
    "title": "Игры разума: фильмы, которые обманывают",
    "description": "Фильмы, где реальность — не то, чем кажется.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты любишь фильмы с твистом — в коллекции их больше десятка.",
    "itemIds": ["8d979f89-2762-5566-9a07-37248a8275e3", "50ad3446-7773-593e-97aa-6a3ddc71448b", "9fa0adaf-8f2d-5b4d-88bf-0a12cbc2612a", "49c823cf-0151-586b-bdda-2c30ac775eef", "231d8a8b-fe4b-5af0-b0b9-cc126cb74182"],
    "type": "mood"
  },
  {
    "id": "based-on-true-story",
    "title": "Основано на реальных событиях",
    "description": "Фильмы, которые рассказывают реальные истории.",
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
    "fact": "У тебя есть «Кикбоксер», «Малышка на миллион», «Гонка», «F1» и «Лучшие из лучших» — пять спортивных драм.",
    "itemIds": ["54f6a495-cef2-5a68-9ea6-0e7687f05ae8", "4aba5cad-9ed5-53c0-80e5-1cc2fca90cd7", "b9838113-a8a2-5616-a09a-e93b859b6727", "bd0cfe07-68a0-592b-965e-93ba304b5252", "76cc4fa1-b2fa-5d90-bdb6-6aa35aa92550"],
    "type": "mood"
  },
  {
    "id": "war-movies",
    "title": "Война: большие сражения",
    "description": "Фильмы о войне, где цена победы — человеческие жизни.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Спасти рядового Райана», «Список Шиндлера», «Рождённый четвёртого июля», «Великий поход пива» и «SAS: Rogue Heroes».",
    "itemIds": ["67d4aec5-a84b-598d-99bf-770d9211ea52", "7baf0fdb-8d3b-5669-b26b-61d9c5c8b51c", "ec0c82e7-c043-5008-b122-444c15efc358", "4be64b22-c556-592f-98ce-7e4d3ba833ef", "2970da38-d827-5512-bcab-4dba07b19d58"],
    "type": "mood"
  },
  {
    "id": "courtroom-drama",
    "title": "Суд идёт: юридические драмы",
    "description": "Фильмы о суде, где слово — оружие, а правда — не всегда очевидна.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Несколько хороших парней» и «Фирма» — две юридические драмы.",
    "itemIds": ["0b63c9c9-a498-5e1a-ade3-e0ff81ece09d", "6149fd18-a9ae-5208-83d5-310a838f4218"],
    "type": "mood"
  },
  {
    "id": "heist-movies",
    "title": "Ограбления: большие деньги",
    "description": "Фильмы об ограблениях, где либо всё идёт по плану, либо план летит к чёрту.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Одиннадцать друзей Оушена» и «Схватка» — два фильма об ограблениях.",
    "itemIds": ["7e74ad44-f5dc-50fe-8e9e-091604893c5a", "61aebf10-b6fa-52bc-82d9-21f2fbe4a16e"],
    "type": "custom"
  },
  {
    "id": "cyberpunk",
    "title": "Киберпанк: будущее уже здесь",
    "description": "Фильмы о будущем, где технологии изменили всё.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты собрал несколько киберпанк-фильмов — от «Матрицы» до «Джонни Мнемоника».",
    "itemIds": ["8d979f89-2762-5566-9a07-37248a8275e3", "3f80fad2-d229-5ee4-85b0-723915f071e0", "5189c29a-6227-5a52-bc2d-04815ce1b3c3", "49c823cf-0151-586b-bdda-2c30ac775eef"],
    "type": "mood"
  },
  {
    "id": "horror-thriller",
    "title": "Хоррор и триллер: не включай свет",
    "description": "Фильмы, от которых стынет кровь.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Остров проклятых» и «Маяк» — два триллера, которые держат в напряжении.",
    "itemIds": ["50ad3446-7773-593e-97aa-6a3ddc71448b", "2722dffc-352d-5b7d-a2b5-cdf031915a07"],
    "type": "mood"
  },
  {
    "id": "sci-fi-classics",
    "title": "Научная фантастика: классика",
    "description": "Фильмы, которые определили жанр.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты собрал классику научной фантастики — от «Матрицы» до «Бегущего по лезвию 2049».",
    "itemIds": ["8d979f89-2762-5566-9a07-37248a8275e3", "3f80fad2-d229-5ee4-85b0-723915f071e0", "e2dd2368-c813-5d61-9467-3dc30eb00aa1", "481317ae-2379-597b-992d-13c443a30467", "5189c29a-6227-5a52-bc2d-04815ce1b3c3"],
    "type": "mood"
  },
  {
    "id": "dystopia",
    "title": "Антиутопия: будущее, которого мы не хотим",
    "description": "Фильмы о мире, где технология победила человека, а свобода стала роскошью.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции шесть антиутопий — от «Матрицы» до «Бегущего по лезвию 2049» и «Бегущего человека».",
    "itemIds": ["8d979f89-2762-5566-9a07-37248a8275e3", "f4430883-1781-5d1e-b7b0-c7c534807d51", "f1c3e166-4886-5e6f-a557-c28782e9c4c3", "3f80fad2-d229-5ee4-85b0-723915f071e0", "6b649844-5cc0-512b-a85e-4d5cba1d9511", "5189c29a-6227-5a52-bc2d-04815ce1b3c3"],
    "type": "mood"
  },
  {
    "id": "artificial-intelligence",
    "title": "Искусственный интеллект: кто мы?",
    "description": "Фильмы, где машины, клоны и репликанты задают вопросы о том, что значит быть человеком.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции пять фильмов об ИИ и клонировании — от «Бегущего по лезвию 2049» до «Шестого дня».",
    "itemIds": ["3f80fad2-d229-5ee4-85b0-723915f071e0", "8d979f89-2762-5566-9a07-37248a8275e3", "5c2aca75-2604-5512-8a88-f0c995016bff", "9237ec90-1941-5ffd-b34b-36213796e41a", "5189c29a-6227-5a52-bc2d-04815ce1b3c3"],
    "type": "mood"
  },
  {
    "id": "fantasy-adventure",
    "title": "Фэнтези и приключения",
    "description": "Фильмы о других мирах, где герои спасают мир.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Властелин колец» и «Фантастические твари» — две фэнтези-франшизы.",
    "itemIds": ["db35746c-cc4b-5d41-8a17-4b4571540810", "bd5af181-8b31-5a24-961c-3d0ce3a1251e", "c2c2b6c4-cb06-575f-bc21-71221eb1f18f", "76b424a2-1c51-5677-b1f7-2d93e73b5216"],
    "type": "mood"
  },
  {
    "id": "road-movies",
    "title": "Дорога зовёт: road movies",
    "description": "Фильмы о путешествиях, где важнее не пункт назначения, а путь.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Дорожное приключение», «На дороге» и «Невероятная жизнь Уолтера Митти» — три road movie.",
    "itemIds": ["77c19105-cd55-5af1-9c66-d29d9c3bbb95", "50d8412e-dbf0-5d7c-acb6-b9aa7d191714", "98f34ef9-d561-5fb5-81df-1993e8521e09"],
    "type": "mood"
  },
  {
    "id": "coming-of-age",
    "title": "Взросление: истории о подростках",
    "description": "Фильмы о взрослении, где герои ищут себя.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции больше десяти фильмов о взрослении — от «Общества мёртвых поэтов» до «Superbad» и «Snack Shack».",
    "itemIds": ["bdf17f36-d03b-5e2d-9faf-1eadaccffb81", "1d7b4333-74a0-531b-bb35-be6383c78a07", "1d4b96e1-6e88-580d-a0a3-f30d5f702685", "118aaf10-426b-5196-96f9-d871a0ba42d7", "9da6aecb-0e39-5e2a-9c88-8f6d4a57f8d8", "0205241b-cbc1-510b-9482-c8b0e47c295f", "aa690401-e25f-5461-b54e-137da0943904", "005ce3d2-9692-53f4-ab19-e4229370ff8b", "fc0f94d1-9a6c-5c67-a89a-24d27cce2b9f", "924af859-c4d6-5c4c-b50d-5111e1995f21"],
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
    "id": "music-movies",
    "title": "Музыкальные фильмы",
    "description": "Фильмы о музыке и музыкантах.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «The Dirt» (о Mötley Crüe) и «SLC Punk!» — два фильма о музыке и субкультурах.",
    "itemIds": ["34acc1d8-4e99-57c8-87f7-6dec45b7bc9f", "aa690401-e25f-5461-b54e-137da0943904"],
    "type": "mood"
  },
  {
    "id": "music-biopic",
    "title": "Музыкальные биографии",
    "description": "Фильмы о реальных музыкантах и группах — от панка до хип-хопа и фолка.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции три музыкальные биографии — «The Dirt», «Straight Outta Compton» и «A Complete Unknown».",
    "itemIds": ["34acc1d8-4e99-57c8-87f7-6dec45b7bc9f", "533f36a6-985b-5631-a773-0b17dc6a32aa", "9c33510f-c10e-5c31-9aae-ac919292128f"],
    "type": "custom"
  },
  {
    "id": "space-vs-earth",
    "title": "Земля в опасности",
    "description": "Фильмы о катастрофах и спасении мира.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Прибытие» и «Аполлон 13» — два фильма о столкновении с неизвестным.",
    "itemIds": ["dc48155f-e4ea-5109-ad60-e7fb43ecd073", "f4a18946-b6a6-5658-8a9c-22bae9e43d31"],
    "type": "mood"
  },
  {
    "id": "disaster-movies",
    "title": "Катастрофы: природа против человека",
    "description": "Фильмы, где стихия или космос проверяют людей на прочность.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции три фильма-катастрофы — «Пик Данте», «Волна» и «Аполлон 13».",
    "itemIds": ["c51c6ca0-1341-585a-9eea-26d2a969a25a", "bb1769c1-11e4-5958-bc2b-d829cb44f993", "f4a18946-b6a6-5658-8a9c-22bae9e43d31"],
    "type": "mood"
  },
  {
    "id": "russian-cinema",
    "title": "Русское кино",
    "description": "Фильмы, снятые в России и СССР.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть несколько русских фильмов — от комедий до драмы.",
    "itemIds": ["4a371d34-ec51-5e27-8100-dbbc7409257c", "a0124612-884c-5d53-990b-669e610cad4d", "5cfb93d3-12ed-509d-81ac-38b8f9308614"],
    "type": "custom"
  },
  {
    "id": "mafia-movies",
    "title": "Мафия: семья и кровь",
    "description": "Фильмы о гангстерах, где семья — это всё, а кровь — валюта.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции шесть криминальных саг — от «Казино» до «Однажды в Америке».",
    "itemIds": ["92d96677-64a5-577e-9e8f-00dc4f14b0ab", "27c62cf8-21f1-52fe-927e-21800c091573", "de93a71a-6bbb-5cc2-b98f-99e18bd4bbe5", "b68a0eb6-e2b5-5e2b-af6f-0f317240bca3", "26cf431b-0dc0-531b-b5e2-41e41e10d314", "05cd067a-5d68-5187-ba72-ddfaf32018c5"],
    "type": "mood"
  },
  {
    "id": "cop-movies",
    "title": "Копы: закон и беспредел",
    "description": "Фильмы о полицейских, где граница между законом и преступлением тонка.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции четыре фильма о копах — «Крепкий орешек», «Полицейский из Беверли-Хиллз»... то есть «Взлом», «Переговорщик» и «Схватка».",
    "itemIds": ["cfc94c4a-fb08-505b-b335-d42677b6841b", "ee33d29e-50f0-56df-9bb0-32fbb20832ad", "6319ea79-c716-5013-8651-465305df0acc", "61aebf10-b6fa-52bc-82d9-21f2fbe4a16e"],
    "type": "mood"
  },
  {
    "id": "long-movies",
    "title": "Долгие фильмы: на весь вечер",
    "description": "Фильмы, которые не спешат.",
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
    "id": "don-johnson",
    "title": "Дон Джонсон: от Майами до Нэша Бриджеса",
    "description": "Дон Джонсон в своих главных ролях — от Сонни Крокетта до Нэша Бриджеса, а также полицейский триллер «Насмерть».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Полиция Майами», «Детектив Нэш Бриджес», а также фильм «Насмерть» (другое название — «Смертельный выстрел»), где Дон Джонсон играет полицейского.",
    "itemIds": ["0c61998b-3a77-52ce-99d4-51f6ef5a8729", "9d473e81-6b78-5b26-b350-94f0e4042e01", "b24fc40f-103a-5fa3-861e-57870393ba75"],
    "type": "actor"
  },
  {
    "id": "friends-comfort",
    "title": "Друзья: уютный марафон",
    "description": "Ситком, который стал фоном для целого поколения. Пересматривать можно с любого места — и всегда будет смешно.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNDVkYjU0MzctMWRmZi00NTkxLTgwZWEtOWVhYjZlYjllYmU4XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты добавил «Друзей» в коллекцию — а рядом с ними отлично заходят «Как я встретил вашу маму» и «Теория Большого взрыва».",
    "itemIds": ["6e06b6d7-1088-51e0-beca-fa62f0ba8b73", "ff0b1407-4787-50c5-a17b-f5be1cbd2f88", "95b9f917-36cc-5a61-b2f5-8d8ef1cf00b5", "dd8dd945-3e45-5f27-8dbc-6c1cc31af0d3"],
    "type": "mood"
  },
  {
    "id": "the-wire-baltimore",
    "title": "Прослушка: Балтимор изнутри",
    "description": "Сериал, который изменил телевидение. Улицы, копы, политики и школа — всё связано, и никто не остаётся чистым.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "«Прослушка» — твой выбор, а рядом с ней — «The Corner» (тот же автор) и «Мы владеем этим городом».",
    "itemIds": ["a2510df3-7444-54da-9c1b-89f629e8420c", "476cd373-9fc1-5e2a-8c8c-f6b5dd88073b", "bfbfce4f-17fc-5530-8670-1cc3d6ce79a5", "9b6dbcc1-230b-5b07-bac8-adf2657eb59f"],
    "type": "mood"
  },
  {
    "id": "nash-bridges-cop",
    "title": "Детектив Нэш Бриджес: коп из Сан-Франциско",
    "description": "Дон Джонсон в роли крутого копа, который работает по-своему. Плюс другие полицейские сериалы с характером.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "«Детектив Нэш Бриджес» — твой выбор, а рядом с ним — «Прослушка» и «Щит» (The Shield).",
    "itemIds": ["9d473e81-6b78-5b26-b350-94f0e4042e01", "e7c83045-cba5-5f20-994a-e6f132bd6fe6", "9b6dbcc1-230b-5b07-bac8-adf2657eb59f", "a2510df3-7444-54da-9c1b-89f629e8420c"],
    "type": "mood"
  },
  {
    "id": "sitcoms-90s-00s",
    "title": "Ситкомы 90-х и 2000-х",
    "description": "Сериалы, которые поднимают настроение — от «Сайнфелда» до «Клиники».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNDVkYjU0MzctMWRmZi00NTkxLTgwZWEtOWVhYjZlYjllYmU4XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты собрал культовые ситкомы — от «Сайнфелда» до «Клиники».",
    "itemIds": ["dcd03c77-f643-5714-b767-ae9e1703343d", "6e06b6d7-1088-51e0-beca-fa62f0ba8b73", "dab1a71e-d145-5cb3-a5a6-f02c5ddb6eb5", "2888a533-1e80-5866-bdea-a990870ccc0c", "dd8dd945-3e45-5f27-8dbc-6c1cc31af0d3"],
    "type": "decade"
  },
  {
    "id": "prestige-drama",
    "title": "Престижные драмы",
    "description": "Сериалы, которые изменили телевидение — от «Сопрано» до «Прослушки».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Сопрано», «Прослушка» и «Щит» — три кита престижной драмы.",
    "itemIds": ["0d8aa070-648c-51c4-b255-ad18cb150de7", "a2510df3-7444-54da-9c1b-89f629e8420c", "e7c83045-cba5-5f20-994a-e6f132bd6fe6", "491fa337-ceac-5570-9425-0ff8346829c0"],
    "type": "mood"
  },
  {
    "id": "crime-series",
    "title": "Криминальные сериалы",
    "description": "Копы, бандиты и все, кто между ними — от «Прослушки» до «Сынов анархии».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "Ты собрал внушительную коллекцию криминальных сериалов — от «Прослушки» до «Сноуфолла».",
    "itemIds": ["a2510df3-7444-54da-9c1b-89f629e8420c", "e7c83045-cba5-5f20-994a-e6f132bd6fe6", "b17a726c-9755-5197-b4d7-1e450c3687c9", "3463088c-614e-585d-ad1b-32f96112d4e2"],
    "type": "mood"
  },
  {
    "id": "sci-fi-series",
    "title": "Фантастические сериалы",
    "description": "Другие миры, технологии и загадки — от «Секретных материалов» до «Silo».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Секретные материалы», «Silo» и «Три тела» — три фантастических сериала.",
    "itemIds": ["9059dbd6-dea1-56af-9546-b917104acc00", "1895f1ca-0f16-5de7-b00d-2b2c34178e9a", "b256d967-4a46-5de9-beb5-3d611a5af374", "4faf95a0-5c49-541c-b3bb-3bfc89ace691"],
    "type": "mood"
  },
  {
    "id": "series-about-work",
    "title": "Сериалы о работе",
    "description": "Офисы, больницы, студии — сериалы о том, как мы проводим половину жизни.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMDI4YjY4NjktYjY5OS00YjVhLTk4YjAtYjY5NzY5NzY5NzY5XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Клиника», «Кремниевая долина» и «Студия» — три сериала о работе.",
    "itemIds": ["dab1a71e-d145-5cb3-a5a6-f02c5ddb6eb5", "469d3476-4437-5c56-93d7-d16609f8efff", "b4b997f2-0176-5739-9c1c-223de8acee72", "e2bbf79b-d4b6-517a-a19f-c1ec28d536dc"],
    "type": "mood"
  },
  {
    "id": "series-2000s",
    "title": "Сериалы 2000-х",
    "description": "Десятилетие, когда телевидение стало искусством — от «Клиники» до «Прослушки».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции много сериалов 2000-х — от «Клиники» до «Прослушки».",
    "itemIds": ["dab1a71e-d145-5cb3-a5a6-f02c5ddb6eb5", "a2510df3-7444-54da-9c1b-89f629e8420c", "e7c83045-cba5-5f20-994a-e6f132bd6fe6", "ff0b1407-4787-50c5-a17b-f5be1cbd2f88", "95b9f917-36cc-5a61-b2f5-8d8ef1cf00b5"],
    "type": "decade"
  },
  {
    "id": "series-2010s",
    "title": "Сериалы 2010-х",
    "description": "Новая волна — от «Карточного домика» до «Мистера Робота».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Карточный домик», «Мистер Робот» и «Атланта» — три сериала 2010-х.",
    "itemIds": ["2e33ad7a-da60-5c15-b888-04bd16c56771", "3cc830e9-fad0-561e-a4b4-38e1f8e2a115", "7b572d41-193e-5496-941b-4757843f2d83", "469d3476-4437-5c56-93d7-d16609f8efff"],
    "type": "decade"
  },
  {
    "id": "series-comfort",
    "title": "Сериалы для уюта",
    "description": "Тёплые, смешные, уютные — сериалы, которые хочется пересматривать.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNDVkYjU0MzctMWRmZi00NTkxLTgwZWEtOWVhYjZlYjllYmU4XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Друзья», «Клиника» и «Как я встретил вашу маму» — три уютных сериала.",
    "itemIds": ["6e06b6d7-1088-51e0-beca-fa62f0ba8b73", "dab1a71e-d145-5cb3-a5a6-f02c5ddb6eb5", "ff0b1407-4787-50c5-a17b-f5be1cbd2f88", "a8d3897a-60f4-559f-886f-e0cb43b461db"],
    "type": "mood"
  },
  {
    "id": "nostalgia-80s",
    "title": "Ностальгия по 80-м: VHS-эпоха",
    "description": "Фильмы, которые мы смотрели на кассетах, перематывая рекламу. Большие плечи, синтезаторы и бесконечные погони.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В твоей коллекции десятки фильмов 80-х — от «Крепкого орешка» до «Хищника».",
    "itemIds": ["cfc94c4a-fb08-505b-b335-d42677b6841b", "481317ae-2379-597b-992d-13c443a30467", "6b649844-5cc0-512b-a85e-4d5cba1d9511", "7baf0fdb-8d3b-5669-b26b-61d9c5c8b51c", "ec0c82e7-c043-5008-b122-444c15efc358"],
    "type": "decade"
  },
  {
    "id": "nostalgia-90s",
    "title": "Ностальгия по 90-м: золотое десятилетие",
    "description": "Боевики, комедии и драмы, на которых выросло целое поколение. Всё, что мы любили в 90-х.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя внушительная коллекция 90-х — от «Матрицы» до «Бойцовского клуба».",
    "itemIds": ["8d979f89-2762-5566-9a07-37248a8275e3", "9fa0adaf-8f2d-5b4d-88bf-0a12cbc2612a", "c2cf68dc-2be6-541d-9bdd-63362697198c", "92d96677-64a5-577e-9e8f-00dc4f14b0ab", "67d4aec5-a84b-598d-99bf-770d9211ea52"],
    "type": "decade"
  },
  {
    "id": "action-80s",
    "title": "Боевики 80-х: эпоха muscle-кино",
    "description": "Шварценеггер, Сталлоне, Уиллис — большие парни, большие пушки и one-liners, которые до сих пор цитируют.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BZjRlNDUxZjAtMzk4ZC00NmM2LWE0YjAtYzM5YjY2MjY3YzQzXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции есть «Крепкий орешек», «Хищник» и «Бегущий человек» — три кита 80-х.",
    "itemIds": ["cfc94c4a-fb08-505b-b335-d42677b6841b", "481317ae-2379-597b-992d-13c443a30467", "6b649844-5cc0-512b-a85e-4d5cba1d9511"],
    "type": "decade"
  },
  {
    "id": "action-90s-classics",
    "title": "Боевики 90-х: классика жанра",
    "description": "Взрывы, погони и харизматичные злодеи. Боевики, которые определили десятилетие.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В твоей коллекции десятки боевиков 90-х — от «Скорости» до «Скалы».",
    "itemIds": ["c917a9cc-c9bb-5aa7-b25c-be340f8597a3", "ca689f34-05f9-5a81-af1f-abc3fb9adf97", "d2c9faea-97ca-5018-b509-ee862420350a", "fb4bd2bf-fb04-5066-afc7-14c2c69d88b8", "ba35623e-c174-5dd5-ba58-158b1702b4b8"],
    "type": "decade"
  },
  {
    "id": "sitcoms-classic",
    "title": "Ситкомы: классика жанра",
    "description": "Сериалы, которые поднимают настроение и не стареют. От «Друзей» до «Сайнфелда».",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BNDVkYjU0MzctMWRmZi00NTkxLTgwZWEtOWVhYjZlYjllYmU4XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Друзья», «Сайнфелд» и «Клиника» — три классических ситкома.",
    "itemIds": ["6e06b6d7-1088-51e0-beca-fa62f0ba8b73", "dcd03c77-f643-5714-b767-ae9e1703343d", "dab1a71e-d145-5cb3-a5a6-f02c5ddb6eb5"],
    "type": "custom"
  },
  {
    "id": "sitcoms-family",
    "title": "Ситкомы про семью",
    "description": "Семейные комедии, где всё как у людей — только смешнее.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Бывает и хуже», «Два с половиной человека» и «Король Квинса» — три семейных ситкома.",
    "itemIds": ["a8d3897a-60f4-559f-886f-e0cb43b461db", "dd8dd945-3e45-5f27-8dbc-6c1cc31af0d3", "2888a533-1e80-5866-bdea-a990870ccc0c"],
    "type": "custom"
  },
  {
    "id": "sitcoms-work",
    "title": "Ситкомы про работу",
    "description": "Офисы, больницы и стартапы — сериалы о том, как мы проводим половину жизни.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMDI4YjY4NjktYjY5OS00YjVhLTk4YjAtYjY5NzY5NzY5NzY5XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    "fact": "У тебя есть «Клиника» и «Кремниевая долина» — два ситкома о работе.",
    "itemIds": ["dab1a71e-d145-5cb3-a5a6-f02c5ddb6eb5", "469d3476-4437-5c56-93d7-d16609f8efff"],
    "type": "custom"
  },
  {
    "id": "franchise-marathon",
    "title": "Марафон франшиз: полные собрания",
    "description": "Полные трилогии и саги из твоей коллекции — можно устроить марафон на несколько вечеров.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции пять полных франшиз — «Матрица», «Властелин колец», «Звёздные войны», «Борн» и «Убить Билла».",
    "itemIds": ["8d979f89-2762-5566-9a07-37248a8275e3", "f4430883-1781-5d1e-b7b0-c7c534807d51", "f1c3e166-4886-5e6f-a557-c28782e9c4c3", "db35746c-cc4b-5d41-8a17-4b4571540810", "bd5af181-8b31-5a24-961c-3d0ce3a1251e", "c2c2b6c4-cb06-575f-bc21-71221eb1f18f", "e2dd2368-c813-5d61-9467-3dc30eb00aa1", "38389ec8-2c53-5ae8-93ff-6efa34d26a4d", "f1071537-951d-53e9-883a-0d77743f4eea", "681ecc6e-d6ab-5cc4-aeb4-ded3d88fa004", "2c616015-11a8-52a0-aa24-7a32fd6f3469", "5fea96d8-9ef1-54fc-834e-d52bae3c7393", "c9622fe8-46e4-5f66-9694-62998c8fafd5", "d536c187-a1ec-5876-852c-e1fa515697b0", "7d6ad8ae-13b1-5a55-8194-b815dce89eba", "3bb051a2-8f5f-57b3-b58c-c833803a835c", "495e351d-7774-5989-a720-875bd716fcbe"],
    "type": "custom"
  },
  {
    "id": "marvel",
    "title": "Marvel: супергерои",
    "description": "Фильмы и сериалы киновселенной Marvel из твоей коллекции.",
    "coverUrl": "https://m.media-amazon.com/images/M/MV5BMTQ2MjA4MTY5N15BMl5BanBnXkFtZTcwNjA4MjA4NA@@._V1_FMjpg_UX1000_.jpg",
    "fact": "В коллекции четыре проекта Marvel — от «Гражданской войны» до «Spider-Noir».",
    "itemIds": ["e8d4849c-cfb7-5d53-8c53-935a62f4dfc2", "94fa9e5c-b20f-5c71-b087-63f3e12cd509", "ccd5c02a-fd6f-53bf-b9da-ebc5f8c96861", "6a41d984-b733-5099-9811-4a30f6c28993"],
    "type": "custom"
  }
];

export function getCuratedItems(id: string): ICuratedCollectionItems {
  const curator = CURATED_MOCKS.find(x => x.id == id);
  return {
    collectionId: id,
    items: MEDIA_MOCKS.filter((item) => curator?.itemIds.find(x=> x == item.id))
  };
}