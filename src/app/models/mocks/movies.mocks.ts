import { IMedia } from './../media.interface';
import { MediaType } from './../media.enum';
import { AggregatorType } from './../aggregator.enum';

export const MOVIES_MOCKS: IMedia[] = 
[
  {
    "title": "Аполлон 13",
    "originalTitle": "Apollo 13",
    "year": 1995,
    "description": "Реальная история астронавтов, которые боролись за выживание после аварии в космосе.",
    "posterUrl": "https://m.media-amazon.com/images/M/MV5BNjEzYjJmNzgtNDkwNy00MTQ4LTlmMWMtNzA4YjE2NjI0ZDg4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0112384",
        "rating": 7.7,
        "genres": [
          "Drama",
          "History"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "326",
        "rating": 7.9,
        "genres": [
          "драма",
          "история"
        ],
        "description": "История космического корабля «Аполлон-13», который должен был доставить людей на Луну, но из-за аварии превратился в хрупкую скорлупку, плывущую в безвоздушном пространстве."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "apollo-13",
        "rating": 3.9
      }
    ],
    "id": "f4a18946-b6a6-5658-8a9c-22bae9e43d31"
  },
  {
    "title": "Эйс Вентура: Розыск домашних животных",
    "originalTitle": "Ace Ventura: Pet Detective",
    "year": 1994,
    "description": "Эксцентричный детектив по розыску животных ищет пропавшего дельфина — талисмана футбольной команды.",
    "posterUrl": "https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/427c3d1d-7a4a-491f-8b8d-5c50d84e361b/orig",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0109040",
        "rating": 6.9,
        "genres": [
          "Comedy",
          "Crime"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "42664",
        "rating": 7.3,
        "genres": [
          "комедия",
          "криминал"
        ],
        "description": "Эксцентричный детектив Эйс Вентура специализируется на розыске пропавших животных. Когда исчезает дельфин — талисман футбольной команды «Майами Долфинс», — к нему обращается владелица команды."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "ace-ventura-pet-detective",
        "rating": 3.1
      }
    ],
    "id": "28bedd38-f43e-52a7-a5cb-fa94ce169ae1"
  },
  {
    "title": "Общество мертвых поэтов",
    "originalTitle": "Dead Poets Society",
    "year": 1989,
    "description": "Учитель литературы вдохновляет студентов на свободу мысли и самовыражения.",
    "posterUrl": "https://avatars.mds.yandex.net/get-kinopoisk-image/1900788/90be882f-10a0-4d28-baab-ad8e326817a7/orig",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0097165",
        "rating": 8.1,
        "genres": [
          "Comedy",
          "Drama"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "448",
        "rating": 8.3,
        "genres": [
          "драма"
        ],
        "description": "Джон Китинг — новый преподаватель английской словесности в консервативном американском колледже. От чопорной массы учителей его выгодно отличают легкость общения, эксцентричное поведение и пренебрежение к программе обучения."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "dead-poets-society",
        "rating": 4.1
      }
    ],
    "id": "bdf17f36-d03b-5e2d-9faf-1eadaccffb81"
  },
  {
    "title": "Тринадцатый этаж",
    "originalTitle": "The Thirteenth Floor",
    "year": 1999,
    "description": "Программист обнаруживает, что его мир — симуляция, а сам он — часть чужой реальности.",
    "posterUrl": "https://cs9.pikabu.ru/post_img/big/2017/09/14/5/1505370029143945481.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0139809",
        "rating": 7,
        "genres": [
          "Mystery",
          "Sci-Fi",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "19044",
        "rating": 7.2,
        "genres": [
          "фантастика",
          "триллер"
        ],
        "description": "Программист Дуглас Холл обнаруживает, что его мир — лишь компьютерная симуляция, созданная ученым Ханноном Фуллером."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-13th-floor",
        "rating": 3.4
      }
    ],
    "id": "49c823cf-0151-586b-bdda-2c30ac775eef"
  },
  {
    "title": "Лучший из лучших",
    "originalTitle": "Best of the Best",
    "year": 1989,
    "description": "Соревнования между командами США и Кореи по тхэквондо.",
    "posterUrl": "https://www.kino-teatr.ru/movie/posters/big/4/8/33584.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0096928",
        "rating": 6.6,
        "genres": [
          "Action",
          "Drama",
          "Sport"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "46424",
        "rating": 6.8,
        "genres": [
          "боевик",
          "спорт"
        ],
        "description": "Сборная США по тхэквондо готовится к ответственным соревнованиям с командой Кореи. Тренер отбирает лучших из лучших, но сможет ли он сплотить их в настоящую команду?"
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "best-of-the-best",
        "rating": 2.9
      }
    ],
    "id": "76cc4fa1-b2fa-5d90-bdb6-6aa35aa92550"
  },
  {
    "title": "Копланд",
    "originalTitle": "Cop Land",
    "year": 1997,
    "description": "Шериф маленького городка вступает в конфликт с коррумпированными копами.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/ru/c/cd/Cop_Land_1997.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0118887",
        "rating": 6.8,
        "genres": [
          "Crime",
          "Drama",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40876",
        "rating": 7.1,
        "genres": [
          "криминал",
          "драма"
        ],
        "description": "Фредди Хефлин — шериф тихого городка, населенного нью-йоркскими полицейскими. Когда он начинает расследовать подозрительное ДТП, то сталкивается с коррупцией и заговорами."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "cop-land",
        "rating": 3.3
      }
    ],
    "id": "ee33d29e-50f0-56df-9bb0-32fbb20832ad"
  },
  {
    "title": "История Бронкса",
    "originalTitle": "A Bronx Tale",
    "year": 1993,
    "description": "Взросление мальчика между двумя отцами - родным и мафиози.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/ru/3/3e/A_Bronx_Tale.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0106489",
        "rating": 7.8,
        "genres": [
          "Crime",
          "Drama"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40877",
        "rating": 8,
        "genres": [
          "криминал",
          "драма"
        ],
        "description": "Маленький Кало живет в Бронксе 1960-х. Его отец — честный рабочий, но мальчик восхищается местным гангстером Сонни, который становится ему вторым отцом."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "a-bronx-tale",
        "rating": 3.8
      }
    ],
    "id": "b68a0eb6-e2b5-5e2b-af6f-0f317240bca3"
  },
  {
    "title": "Эйр Америка",
    "originalTitle": "Air America",
    "year": 1990,
    "description": "Приключения пилотов секретной авиакомпании во время Вьетнамской войны.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/11/Air_America_%28film%29.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0099005",
        "rating": 5.8,
        "genres": [
          "Action",
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40878",
        "rating": 6.5,
        "genres": [
          "комедия",
          "боевик"
        ],
        "description": "Два пилота работают на секретную авиакомпанию ЦРУ во время Вьетнамской войны, занимаясь контрабандой оружия и наркотиков."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "air-america",
        "rating": 2.7
      }
    ],
    "id": "846a9d9d-3fa4-5616-bd61-09500af7c290"
  },
  {
    "title": "Аэроплан!",
    "originalTitle": "Airplane!",
    "year": 1980,
    "description": "Культовая пародия на фильмы-катастрофы.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/21/Airplane%21_%281980_film%29.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0080339",
        "rating": 7.7,
        "genres": [
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40879",
        "rating": 7.9,
        "genres": [
          "комедия"
        ],
        "description": "Бывший военный летчик Тед Страйкер должен посадить пассажирский самолет после того, как весь экипаж отравился едой. Пародия на фильмы-катастрофы."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "airplane",
        "rating": 3.9
      }
    ],
    "id": "52e34ecc-619e-5278-bc5a-dca01d357717"
  },
  {
    "title": "Бивис и Баттхед уделывают Америку",
    "originalTitle": "Beavis and Butt-Head Do America",
    "year": 1996,
    "description": "Приключения двух туповатых подростков по всей Америке.",
    "posterUrl": "https://static.okko.tv/images/v4/4462885f-9e51-48f7-83a4-9fe0e2c0d01b?scale=1&quality=80",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0115641",
        "rating": 6.7,
        "genres": [
          "Animation",
          "Adventure",
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40880",
        "rating": 7.2,
        "genres": [
          "мультфильм",
          "комедия"
        ],
        "description": "Бивис и Баттхед отправляются в путешествие по Америке, чтобы найти свой украденный телевизор, но случайно становятся мишенями для спецслужб."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "beavis-and-butt-head-do-america",
        "rating": 3.3
      }
    ],
    "id": "a1628947-5c3b-5975-b066-a38308e61a6f"
  },
  {
    "title": "Ребята по соседству",
    "originalTitle": "Boyz n the Hood",
    "year": 1991,
    "description": "Жизнь подростков в криминальных районах Лос-Анджелеса.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/en/c/c3/Boyz_n_the_hood_poster.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0101507",
        "rating": 7.8,
        "genres": [
          "Crime",
          "Drama"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40881",
        "rating": 7.9,
        "genres": [
          "драма"
        ],
        "description": "Три молодых афроамериканца пытаются выжить в криминальном районе Лос-Анджелеса, где банды, наркотики и насилие — часть повседневной жизни."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "boyz-n-the-hood",
        "rating": 3.9
      }
    ],
    "id": "5c237482-5f4e-569e-aa7e-93ff13d0f76c"
  },
  {
    "title": "Что гложет Гилберта Грейпа",
    "originalTitle": "What's Eating Gilbert Grape",
    "year": 1993,
    "description": "Молодой человек заботится о младшем брате-аутисте и тучной матери.",
    "posterUrl": "https://m.media-amazon.com/images/I/71KyURgsw8L.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0108550",
        "rating": 7.8,
        "genres": [
          "Drama"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40882",
        "rating": 8.1,
        "genres": [
          "драма"
        ],
        "description": "Гилберт Грейп живет в маленьком городке, где он заботится о своем младшем брате Арни, страдающем аутизмом, и тучной матери, которая не выходит из дома."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "what-s-eating-gilbert-grape",
        "rating": 3.9
      }
    ],
    "id": "c9f2594e-3a2b-56d5-a704-2cef78622909"
  },
  {
    "title": "Насмерть",
    "originalTitle": "Dead Bang",
    "year": 1989,
    "description": "Детектив расследует убийство полицейского.",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrcLWjzjXZ6KL-pQZosNsw-KcSwLWDoWAm-Q&s",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0097157",
        "rating": 6.3,
        "genres": [
          "Action",
          "Crime",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40883",
        "rating": 6.5,
        "genres": [
          "боевик",
          "триллер"
        ],
        "description": "Детектив Джерри Бек расследует убийство полицейского, которое приводит его к неонацистской группировке."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "dead-bang",
        "rating": 2.9
      }
    ],
    "id": "b24fc40f-103a-5fa3-861e-57870393ba75"
  },
  {
    "title": "Джонни-мнемоник",
    "originalTitle": "Johnny Mnemonic",
    "year": 1995,
    "description": "Курьер с имплантом в голове становится мишенью якудзы.",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm_WDiNZ6ByNKwKGmYiPRDqxtpfbzAuPO0og&s",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0113481",
        "rating": 5.6,
        "genres": [
          "Action",
          "Sci-Fi",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40884",
        "rating": 6.1,
        "genres": [
          "фантастика",
          "киберпанк"
        ],
        "description": "Джонни — курьер, который перевозит данные в импланте в своей голове. Когда он получает информацию, за которой охотится якудза, его жизнь превращается в бегство."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "johnny-mnemonic",
        "rating": 2.8
      }
    ],
    "id": "5189c29a-6227-5a52-bc2d-04815ce1b3c3"
  },
  {
    "title": "Империя Рекордс",
    "originalTitle": "Empire Records",
    "year": 1995,
    "description": "Один день из жизни сотрудников музыкального магазина.",
    "posterUrl": "https://avatars.mds.yandex.net/get-kinopoisk-image/1629390/0670b28e-9eec-4312-8172-0babe2fc7fe5/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0112966",
        "rating": 6.7,
        "genres": [
          "Comedy",
          "Drama",
          "Music"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40885",
        "rating": 7,
        "genres": [
          "комедия",
          "драма"
        ],
        "description": "Один день из жизни сотрудников независимого музыкального магазина, которые пытаются спасти его от поглощения крупной сетью."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "empire-records",
        "rating": 3.4
      }
    ],
    "id": "005ce3d2-9692-53f4-ab19-e4229370ff8b"
  },
  {
    "title": "С широко закрытыми глазами",
    "originalTitle": "Eyes Wide Shut",
    "year": 1999,
    "description": "Последний фильм Кубрика о сексуальных приключениях врача.",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuBWVuPg6LX65JAPVf8nQb_H0Y6OtE5L6XIw&s",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0120663",
        "rating": 7.5,
        "genres": [
          "Drama",
          "Mystery",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40886",
        "rating": 7.7,
        "genres": [
          "драма",
          "триллер"
        ],
        "description": "После того как жена признается в своих эротических фантазиях, доктор Билл Харфорд отправляется в ночное путешествие по сексуальному подполью Нью-Йорка."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "eyes-wide-shut",
        "rating": 3.8
      }
    ],
    "id": "7f35da91-f146-5bf0-bb9b-9428d68eab0a"
  },
  {
    "title": "Голый пистолет",
    "originalTitle": "The Naked Gun",
    "year": 1988,
    "description": "Неуклюжий полицейский расследует покушение на королеву Англии.",
    "posterUrl": "https://images.squarespace-cdn.com/content/v1/5b18735a3917ee20d18a2117/361f5dfd-164e-4bd0-a8fd-51cca3cf52bc/p11300_p_v8_ak.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0095705",
        "rating": 7.6,
        "genres": [
          "Comedy",
          "Crime"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40887",
        "rating": 7.8,
        "genres": [
          "комедия"
        ],
        "description": "Неуклюжий лейтенант Фрэнк Дребин расследует покушение на королеву Елизавету II во время визита в США."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-naked-gun-from-the-files-of-police-squad",
        "rating": 3.7
      }
    ],
    "id": "a8944750-2825-5ef6-b5d7-b96519c27d14"
  },
  {
    "title": "В отрыв!",
    "originalTitle": "Human Traffic",
    "year": 1999,
    "description": "Уикенд пяти друзей, увлекающихся клубной культурой.",
    "posterUrl": "https://blog.12edit.ru/content/images/2022/07/human-traffic.webp",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0188674",
        "rating": 7.1,
        "genres": [
          "Comedy",
          "Drama",
          "Music"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40888",
        "rating": 7.3,
        "genres": [
          "комедия",
          "драма"
        ],
        "description": "Пять друзей проводят выходные в кардиффской клубной сцене, погружаясь в мир музыки, наркотиков и ночной жизни."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "human-traffic",
        "rating": 3.5
      }
    ],
    "id": "d9ab31d2-9c86-52c2-a612-d3a430ccfff4"
  },
  {
    "title": "Крупная рыба",
    "originalTitle": "Big Fish",
    "year": 2003,
    "description": "Сын пытается понять правду за невероятными историями отца.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Big_Fish_movie_poster.png/250px-Big_Fish_movie_poster.png",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0319061",
        "rating": 8,
        "genres": [
          "Adventure",
          "Drama",
          "Fantasy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40889",
        "rating": 8.2,
        "genres": [
          "фэнтези",
          "драма"
        ],
        "description": "Умирающий отец рассказывает сыну невероятные истории своей жизни. Сын пытается отделить правду от вымысла и понять своего отца перед его смертью."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "big-fish",
        "rating": 4
      }
    ],
    "id": "8ebde00c-959d-5597-9578-56a5e224ace5"
  },
  {
    "title": "Последний киногерой",
    "originalTitle": "Last Action Hero",
    "year": 1993,
    "description": "Мальчик попадает в мир боевиков своего кумира.",
    "posterUrl": "https://m.media-amazon.com/images/I/919ii8V-U2L._UF1000,1000_QL80_.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0107362",
        "rating": 6.4,
        "genres": [
          "Action",
          "Adventure",
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40890",
        "rating": 6.7,
        "genres": [
          "фантастика",
          "боевик"
        ],
        "description": "Мальчик Дэнни попадает в мир боевиков своего кумира Джека Слэйтера с помощью волшебного билета в кино."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "last-action-hero",
        "rating": 3.2
      }
    ],
    "id": "943361eb-24d6-5fc0-874a-938c9898b716"
  },
  {
    "title": "Лоуренс Аравийский",
    "originalTitle": "Lawrence of Arabia",
    "year": 1962,
    "description": "Эпическая биография Т.Э. Лоуренса.",
    "posterUrl": "https://avatars.mds.yandex.net/get-kinopoisk-image/10592371/c947d9d5-7cb2-45e0-9a4a-20be4ef2efbb/220x330",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0056172",
        "rating": 8.3,
        "genres": [
          "Adventure",
          "Biography",
          "Drama"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40891",
        "rating": 8.5,
        "genres": [
          "исторический",
          "драма"
        ],
        "description": "Эпическая биография Т.Э. Лоуренса, британского офицера, который возглавил арабское восстание против Османской империи во время Первой мировой войны."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "lawrence-of-arabia",
        "rating": 4.3
      }
    ],
    "id": "4c91b5ec-ab40-5d67-876f-7b64ef9da4b8"
  },
  {
    "title": "Бездельники",
    "originalTitle": "Mallrats",
    "year": 1995,
    "description": "Два друга проводят день в торговом центре после расставаний.",
    "posterUrl": "https://static.thcdn.com/images/large/original//productimg/1600/1600/13462874-2805163343336227.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0113749",
        "rating": 6.8,
        "genres": [
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40892",
        "rating": 7,
        "genres": [
          "комедия"
        ],
        "description": "Два друга проводят день в торговом центре после того, как их девушки бросают их, и попадают в череду абсурдных ситуаций."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "mallrats",
        "rating": 3.3
      }
    ],
    "id": "2b12ff8d-0277-55a5-89e1-962214076bc2"
  },
  {
    "title": "Сквозь горизонт",
    "originalTitle": "Event Horizon",
    "year": 1997,
    "description": "Космический корабль возвращается из другого измерения.",
    "posterUrl": "https://m.media-amazon.com/images/I/61x9odTJjPL._UF1000,1000_QL80_.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0119081",
        "rating": 6.6,
        "genres": [
          "Horror",
          "Sci-Fi",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40893",
        "rating": 6.8,
        "genres": [
          "ужасы",
          "фантастика"
        ],
        "description": "В 2047 году спасательная команда отправляется на поиски пропавшего корабля 'Event Horizon', который неожиданно появился на орбите Нептуна после семи лет отсутствия. На борту они обнаруживают следы ужасных событий."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "event-horizon",
        "rating": 3.3
      }
    ],
    "id": "7f88e925-c8d5-5a5a-97d4-b5205049b23f"
  },
  {
    "title": "Специалист",
    "originalTitle": "The Specialist",
    "year": 1994,
    "description": "Профессиональный киллер и его бывшая коллега мстят мафии.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/ru/6/69/The_Specialist_Poster.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0111255",
        "rating": 5.6,
        "genres": [
          "Action",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40894",
        "rating": 6,
        "genres": [
          "боевик",
          "триллер"
        ],
        "description": "Экс-агент ЦРУ Рэй Куик специализируется на взрывах. Когда к нему обращается женщина с просьбой помочь отомстить мафии за убийство родителей, он соглашается, не подозревая, что это ловушка."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-specialist",
        "rating": 2.7
      }
    ],
    "id": "c6fc1965-3d23-5fd1-87ec-a3e3163f2e7d"
  },
  {
    "title": "Адвокат дьявола",
    "originalTitle": "The Devil's Advocate",
    "year": 1997,
    "description": "Молодой адвокат узнаёт, что его босс - сам дьявол.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/3f/Devilsadvocate.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0118971",
        "rating": 7.5,
        "genres": [
          "Drama",
          "Horror",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40895",
        "rating": 7.8,
        "genres": [
          "фэнтези",
          "триллер",
          "драма"
        ],
        "description": "Молодой адвокат Кевин Ломакс получает предложение работы в престижной нью-йоркской фирме. Вскоре он понимает, что его босс Джон Милтон - не кто иной, как сам дьявол."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-devils-advocate",
        "rating": 3.6
      }
    ],
    "id": "e33ade56-1121-507e-87e5-fed781b27ec6"
  },
  {
    "title": "Переговорщик",
    "originalTitle": "The Negotiator",
    "year": 1998,
    "description": "Лучший переговорщик Чикаго берет заложников, чтобы доказать свою невиновность.",
    "posterUrl": "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p21443_p_v13_aj.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0120768",
        "rating": 7.3,
        "genres": [
          "Action",
          "Crime",
          "Drama"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40896",
        "rating": 7.6,
        "genres": [
          "триллер",
          "криминал"
        ],
        "description": "Лучший переговорщик полиции Чикаго Дэнни Роман, обвиненный в убийстве напарника и коррупции, берет в заложники сотрудников внутреннего расследования, чтобы доказать свою невиновность."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-negotiator",
        "rating": 3.4
      }
    ],
    "id": "6319ea79-c716-5013-8651-465305df0acc"
  },
  {
    "title": "Невиновный",
    "originalTitle": "Wrongfully Accused",
    "year": 1998,
    "description": "Пародия на триллеры с Лесли Нильсеном.",
    "posterUrl": "https://m.media-amazon.com/images/M/MV5BNzA1YzFlOTEtOTkzZC00MzE3LWFlYmEtYThmMzVmYjQ5ZjgxXkEyXkFqcGc@._V1_.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0120483",
        "rating": 5.7,
        "genres": [
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40897",
        "rating": 6,
        "genres": [
          "комедия"
        ],
        "description": "Пародия на триллеры в исполнении Лесли Нильсена. Герой оказывается в центре заговора и вынужден скрываться, доказывая свою невиновность."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "wrongfully-accused",
        "rating": 2.8
      }
    ],
    "id": "2f0337fc-2f41-5ebe-b4f7-b772e3c6349c"
  },
  {
    "title": "Гудзонский ястреб",
    "originalTitle": "Hudson Hawk",
    "year": 1991,
    "description": "Вор-джентльмен втянут в авантюру с похищением произведений искусства.",
    "posterUrl": "https://ir.ozone.ru/s3/multimedia-n/c1000/6682654571.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0102070",
        "rating": 5.7,
        "genres": [
          "Action",
          "Adventure",
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40898",
        "rating": 6.2,
        "genres": [
          "комедия",
          "боевик"
        ],
        "description": "Вор-джентльмен Эдди 'Ястреб' Хадсон выходит из тюрьмы и сразу же втягивается в авантюру по похищению произведений искусства Леонардо да Винчи для таинственных заказчиков."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "hudson-hawk",
        "rating": 2.9
      }
    ],
    "id": "7e7310fc-be2b-5421-9b5a-798c46c9be68"
  },
  {
    "title": "Джерри Магуайер",
    "originalTitle": "Jerry Maguire",
    "year": 1996,
    "description": "Спортивный агент начинает бизнес с одним клиентом.",
    "posterUrl": "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p18815_p_v10_aa.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0116695",
        "rating": 7.3,
        "genres": [
          "Comedy",
          "Drama",
          "Romance"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40899",
        "rating": 7.6,
        "genres": [
          "драма",
          "комедия",
          "спорт"
        ],
        "description": "Спортивный агент Джерри Магуайер теряет работу после того, как публикует манифест о честности в спортивном бизнесе. Единственный, кто остается с ним - футболист Род Тидвелл и влюбленная в него секретарша."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "jerry-maguire",
        "rating": 3.5
      }
    ],
    "id": "86ff9f85-8bd0-5957-9325-338114fa7ef6"
  },
  {
    "title": "История о нас",
    "originalTitle": "The Story of Us",
    "year": 1999,
    "description": "Супруги анализируют 15 лет брака перед возможным разводом.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/ru/thumb/3/36/The_Story_of_Us.jpg/250px-The_Story_of_Us.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0160916",
        "rating": 6.3,
        "genres": [
          "Comedy",
          "Drama",
          "Romance"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40900",
        "rating": 6.5,
        "genres": [
          "драма",
          "мелодрама"
        ],
        "description": "Бен и Кэти Джордан проводят лето отдельно друг от друга, размышляя о 15 годах брака и решая, стоит ли им продолжать отношения или подать на развод."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-story-of-us",
        "rating": 3
      }
    ],
    "id": "598ef9e8-8ac0-559c-905f-d34ee7873e8d"
  },
  {
    "title": "Казино",
    "originalTitle": "Casino",
    "year": 1995,
    "description": "Скорсезе показывает подпольную жизнь Лас-Вегаса 1970-х.",
    "posterUrl": "https://a.ltrbxd.com/resized/sm/upload/6p/om/dp/mc/casino-original-0-600-0-900-crop.jpg?v=4bb9a2596f",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0112641",
        "rating": 8.2,
        "genres": [
          "Crime",
          "Drama"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40901",
        "rating": 8.4,
        "genres": [
          "криминал",
          "драма"
        ],
        "description": "Лас-Вегас, 1970-е. Сэм 'Ас' Ротштейн управляет казино 'Танжерс' для мафии. Его друг Ники Санторо обеспечивает безопасность, но их отношения осложняются, когда Сэм женится на бывшей проститутке Джинджер."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "casino",
        "rating": 4.1
      }
    ],
    "id": "92d96677-64a5-577e-9e8f-00dc4f14b0ab"
  },
  {
    "title": "Кикбоксер",
    "originalTitle": "Kickboxer",
    "year": 1989,
    "description": "Американец едет в Таиланд, чтобы отомстить за брата.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/en/b/b6/Kickboxer_poster.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0097659",
        "rating": 6.8,
        "genres": [
          "Action"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40902",
        "rating": 7.1,
        "genres": [
          "боевик"
        ],
        "description": "Курт Слоан едет в Таиланд, чтобы отомстить за жестокое избиение своего брата Эрика, чемпиона по кикбоксингу, которое организовал местный боец Тонг По."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "kickboxer",
        "rating": 3.2
      }
    ],
    "id": "54f6a495-cef2-5a68-9ea6-0e7687f05ae8"
  },
  {
    "title": "Мэверик",
    "originalTitle": "Maverick",
    "year": 1994,
    "description": "Ловкий игрок в покер стремится попасть на крупный турнир.",
    "posterUrl": "https://avatars.mds.yandex.net/get-kinopoisk-image/4303601/7bbe88eb-2f2d-41bd-be84-a6f98cd781e3/220x330",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0110478",
        "rating": 7,
        "genres": [
          "Action",
          "Adventure",
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40903",
        "rating": 7.3,
        "genres": [
          "комедия",
          "вестерн"
        ],
        "description": "Бретт Мэверик - ловкий игрок в покер, который стремится собрать деньги для участия в крупном турнире. В пути он встречает красивую мошенницу Аннабелль и загадочного маршала."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "maverick",
        "rating": 3.3
      }
    ],
    "id": "7e983d49-e684-5a7c-9cb4-fe6220bef158"
  },
  {
    "title": "Последний бойскаут",
    "originalTitle": "The Last Boy Scout",
    "year": 1991,
    "description": "Частный детектив и бывший футболист расследуют убийство.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/0d/Last_boy_scout.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0102266",
        "rating": 7,
        "genres": [
          "Action",
          "Comedy",
          "Crime"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40904",
        "rating": 7.3,
        "genres": [
          "боевик"
        ],
        "description": "Частный детектив Джо Халленбек и бывший футболист Джимми Дикс вынуждены объединиться, чтобы расследовать убийство подруги Джимми и раскрыть коррупционный заговор в профессиональном футболе."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-last-boy-scout",
        "rating": 3.4
      }
    ],
    "id": "f44ef6eb-c077-5e2b-9347-609c791a2092"
  },
  {
    "title": "Правдивая ложь",
    "originalTitle": "True Lies",
    "year": 1994,
    "description": "Секретный агент скрывает работу от жены.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/en/8/81/True_Lies_poster.png",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0111503",
        "rating": 7.2,
        "genres": [
          "Action",
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "462",
        "rating": 7.9,
        "genres": [
          "Боевик",
          "Комедия"
        ],
        "description": "Гарри — супершпион, работающий на американскую разведку. Он скрывает свою истинную профессию от жены Хелен, которая считает его скучным продавцом компьютеров. Когда Гарри узнаёт, что Хелен флиртует с подозрительным мужчиной, он использует все свои навыки, чтобы разоблачить его."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "true-lies",
        "rating": 3.5
      }
    ],
    "id": "d2c9faea-97ca-5018-b509-ee862420350a"
  },
  {
    "title": "Рождённый четвёртого июля",
    "originalTitle": "Born on the Fourth of July",
    "year": 1989,
    "description": "История ветерана Вьетнама, ставшего антивоенным активистом.",
    "posterUrl": "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p12039_p_v8_ag.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0096969",
        "rating": 7.2,
        "genres": [
          "Biography",
          "Drama",
          "War"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "460",
        "rating": 7.7,
        "genres": [
          "Военный",
          "Драма"
        ],
        "description": "Рон Ковик — патриотично настроенный молодой человек, который отправляется во Вьетнам, полный желания служить своей стране. Однако война меняет его взгляды на жизнь, и он становится активным участником антивоенного движения."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "born-on-the-fourth-of-july",
        "rating": 3.7
      }
    ],
    "id": "ec0c82e7-c043-5008-b122-444c15efc358"
  },
  {
    "title": "Совершенно секретно!",
    "originalTitle": "Top Secret!",
    "year": 1984,
    "description": "Пародия на шпионские фильмы и мюзиклы.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/ru/a/a4/Topsecretposter.PNG",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0088286",
        "rating": 7.2,
        "genres": [
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "461",
        "rating": 7.5,
        "genres": [
          "Комедия"
        ],
        "description": "Американский рок-певец Ник Риверс приезжает с гастролями в Восточную Германию, где случайно оказывается вовлечён в деятельность подпольного сопротивления. Фильм пародирует шпионские боевики и мюзиклы эпохи холодной войны."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "top-secret",
        "rating": 3.6
      }
    ],
    "id": "33b170eb-243b-5062-8d71-89d1a2db18ce"
  },
  {
    "title": "Шакал",
    "originalTitle": "The Jackal",
    "year": 1997,
    "description": "Наёмник планирует убийство, а ФБР пытается его остановить.",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR167-BTRET9mlVW_wPP96zmWRXSZXrklfLGQ&s",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0119395",
        "rating": 6.4,
        "genres": [
          "Action",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "463",
        "rating": 7.1,
        "genres": [
          "Боевик",
          "Триллер"
        ],
        "description": "Таинственный наёмник по прозвищу Шакал получает задание убить высокопоставленного американского чиновника. ФБР и российская мафия объединяются, чтобы остановить его, используя бывшего заключённого в качестве приманки."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-jackal",
        "rating": 2.9
      }
    ],
    "id": "ba35623e-c174-5dd5-ba58-158b1702b4b8"
  },
  {
    "title": "Матрица",
    "originalTitle": "The Matrix",
    "year": 1999,
    "description": "Хакер Нео узнает, что его мир — виртуальная реальность, созданная машинами.",
    "posterUrl": "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0133093",
        "rating": 8.7,
        "genres": [
          "Action",
          "Sci-Fi"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "464",
        "rating": 8.5,
        "genres": [
          "Фантастика",
          "Боевик"
        ],
        "description": "Хакер по кличке Нео узнаёт страшную правду: мир, в котором он живёт, — это иллюзия, созданная разумными машинами, поработившими человечество. Нео присоединяется к группе повстанцев, которые борются против системы."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-matrix",
        "rating": 4.2
      }
    ],
    "id": "8d979f89-2762-5566-9a07-37248a8275e3"
  },
  {
    "title": "Матрица: Перезагрузка",
    "originalTitle": "The Matrix Reloaded",
    "year": 2003,
    "description": "Борцы за свободу Нео, Тринити и Морфеус продолжают руководить восстанием людей против Армии Машин. Для уничтожения системы репрессий и эксплуатации они вынуждены прибегнуть не только к арсеналу превосходного оружия, но и к своим выдающимся навыкам.",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToSd1z1GN4cNZfx26_SFNxHNf-uQqsHY6XCw&s",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0234215",
        "rating": 7.2,
        "genres": [
          "Action",
          "Sci-Fi"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "465",
        "rating": 7.8,
        "genres": [
          "Фантастика",
          "Боевик"
        ],
        "description": "Нео, Тринити и Морфеус продолжают борьбу против машин. Нео пытается понять природу своих способностей, в то время как армия машин готовится к атаке на последний оплот человечества — город Зион."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-matrix-reloaded",
        "rating": 3.5
      }
    ],
    "id": "f4430883-1781-5d1e-b7b0-c7c534807d51"
  },
  {
    "id": "f1c3e166-4886-5e6f-a557-c28782e9c4c3",
    "title": "Матрица: Революция",
    "originalTitle": "The Matrix Revolution",
    "year": 2003,
    "description": "Пока армия Машин пытается уничтожить Зион, его жители из последних сил держат оборону. Но удастся ли им предотвратить полное вторжение в город кишащей орды беспощадных машин до того, как Нео соберет все свои силы и положит конец войне?",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaaEyG3vUggx6ZfkoMymm0HDQX0Ooz0wfn9g&s",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0242653",
        "rating": 6.8,
        "genres": [
          "Action",
          "Sci-Fi"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "466",
        "rating": 7.5,
        "genres": [
          "Фантастика",
          "Боевик"
        ],
        "description": "Заключительная часть трилогии. Нео отправляется в Матрицу, чтобы встретиться с Архитектором, в то время как жители Зиона готовятся к последней битве с армией машин. Судьба человечества висит на волоске."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-matrix-revolutions",
        "rating": 3.2
      }
    ]
  },
  {
    "title": "Горбатая гора",
    "originalTitle": "Brokeback Mountain",
    "year": 2005,
    "description": "История сложных отношений двух ковбоев на протяжении 20 лет.",
    "posterUrl": "https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/2c2deccc-a3f7-43ba-825b-e42aea5dbf2f/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0388795",
        "rating": 7.7,
        "genres": [
          "Drama",
          "Romance"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "467",
        "rating": 7.9,
        "genres": [
          "Драма",
          "Мелодрама"
        ],
        "description": "Двое молодых ковбоев, Эннис и Джек, встречаются на работе летом 1963 года и обнаруживают, что их связывает не только дружба. Их отношения продолжаются на протяжении многих лет, несмотря на социальные нормы и личные обязательства."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "brokeback-mountain",
        "rating": 4
      }
    ],
    "id": "a65c31bf-0b27-5188-9979-59b4a96b4a97"
  },
  {
    "title": "Где моя тачка, чувак?",
    "originalTitle": "Dude, Where's My Car?",
    "year": 2000,
    "description": "Два приятеля пытаются вспомнить, где оставили машину после вечеринки.",
    "posterUrl": "https://avatars.mds.yandex.net/get-kinopoisk-image/4774061/ee0fdc7f-f81c-4106-8464-96b9efbaf9c7/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0242423",
        "rating": 5.5,
        "genres": [
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "468",
        "rating": 6.3,
        "genres": [
          "Комедия"
        ],
        "description": "Джесси и Честер просыпаются после бурной вечеринки и не могут вспомнить, где оставили свою машину. Их поиски превращаются в череду абсурдных приключений с участием инопланетян, стриптизёрш и культистов."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "dude-wheres-my-car",
        "rating": 2.7
      }
    ],
    "id": "a40287a8-35ef-5722-80b4-fa78042358c3"
  },
  {
    "id": "fc0f94d1-9a6c-5c67-a89a-24d27cce2b9f",
    "title": "Фанатик",
    "originalTitle": "The Believer",
    "year": 2001,
    "description": "История одержимого фаната, преследующего свою жертву.",
    "posterUrl": "https://www.kino-teatr.ru/movie/posters/big/4/0/27404.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0247199",
        "rating": 7.1,
        "genres": [
          "Drama",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "469",
        "rating": 7.3,
        "genres": [
          "Триллер",
          "Драма"
        ],
        "description": "Дэнни Бэлнт — молодой еврей, который становится неонацистом. Его внутренний конфликт и ненависть к самому себе приводят к трагическим последствиям. Фильм основан на реальной истории."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-believer",
        "rating": 3.6
      }
    ]
  },
  {
    "id": "4a371d34-ec51-5e27-8100-dbbc7409257c",
    "title": "Гитлер капут!",
    "originalTitle": "Гитлер капут!",
    "year": 2008,
    "description": "Сатирическая комедия о Великой Отечественной войне.",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaDrW4ycsLcgxCYCONEbdsYkbI6AKFk0zEaw&s",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt1230165",
        "rating": 5.2,
        "genres": [
          "Comedy",
          "War"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "471",
        "rating": 6.1,
        "genres": [
          "Комедия",
          "Военный"
        ],
        "description": "Сатирическая комедия о Великой Отечественной войне, где советские разведчики внедряются в ближайшее окружение Гитлера. Фильм пародирует как советские, так и немецкие военные фильмы."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "hitler-kaput",
        "rating": 2.5
      }
    ]
  },
  {
    "title": "Царство небесное",
    "originalTitle": "Kingdom of Heaven",
    "year": 2005,
    "description": "Эпическая история о крестоносце Балиане во времена Крестовых походов.",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyQPImB_GQzfZfxVHlS4mKzRv13hZ5uuGtJw&s",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0320661",
        "rating": 7.2,
        "genres": [
          "Adventure",
          "Drama",
          "History"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "472",
        "rating": 7.6,
        "genres": [
          "Исторический",
          "Драма",
          "Военный"
        ],
        "description": "XII век. Балиан, французский кузнец, после смерти жены отправляется в Иерусалим, где становится защитником города во время осады крестоносцами. Ему предстоит сделать трудный выбор между верой и долгом."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "kingdom-of-heaven",
        "rating": 3.7
      }
    ],
    "id": "02b23257-eff0-5d21-8e28-d05da6f4583d"
  },
  {
    "title": "Дорожное приключение",
    "originalTitle": "Road Trip",
    "year": 2000,
    "description": "Группа студентов отправляется в безумное путешествие через всю страну.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/ru/d/d9/%D0%94%D0%BE%D1%80%D0%BE%D0%B6%D0%BD%D1%8B%D0%B5_%D0%BF%D1%80%D0%B8%D0%BA%D0%BB%D1%8E%D1%87%D0%B5%D0%BD%D0%B8%D1%8F_-_%D0%BF%D0%BE%D1%81%D1%82%D0%B5%D1%80.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0215129",
        "rating": 6.4,
        "genres": [
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "473",
        "rating": 6.7,
        "genres": [
          "Комедия"
        ],
        "description": "Группа студентов колледжа отправляется в безумное путешествие через всю страну, чтобы вернуть компрометирующую видеокассету, которую случайно отправили девушке одного из них. По пути их ждут невероятные приключения."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "road-trip",
        "rating": 2.9
      }
    ],
    "id": "77c19105-cd55-5af1-9c66-d29d9c3bbb95"
  },
  {
    "title": "Самый лучший фильм",
    "originalTitle": "Самый лучший фильм",
    "year": 2007,
    "description": "Пародия на российское кино и телевидение 2000-х годов.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/ru/e/e4/%D0%9F%D0%BE%D1%81%D1%82%D0%B5%D1%80_%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%B0_%C2%AB%D0%A1%D0%B0%D0%BC%D1%8B%D0%B9_%D0%BB%D1%83%D1%87%D1%88%D0%B8%D0%B9_%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%C2%BB.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt1230166",
        "rating": 4.5,
        "genres": [
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "474",
        "rating": 5.8,
        "genres": [
          "Комедия",
          "Пародия"
        ],
        "description": "Пародийный фильм, высмеивающий клише российского кино и телевидения 2000-х годов. Главный герой — простой парень, который случайно становится звездой, но его слава оказывается мимолётной."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "samyj-luchshij-film",
        "rating": 2.1
      }
    ],
    "id": "a0124612-884c-5d53-990b-669e610cad4d"
  },
  {
    "title": "Отступники",
    "originalTitle": "The Departed",
    "year": 2006,
    "description": "Двойной агент в полиции и полицейский под прикрытием в мафии пытаются вычислить друг друга.",
    "posterUrl": "https://m.media-amazon.com/images/M/MV5BMTI1MTY2OTIxNV5BMl5BanBnXkFtZTYwNjQ4NjY3._V1_.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0407887",
        "rating": 8.5,
        "genres": [
          "Crime",
          "Drama",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "475",
        "rating": 8.3,
        "genres": [
          "Криминал",
          "Триллер",
          "Драма"
        ],
        "description": "Бостон, 2000-е годы. Полиция внедряет своего агента в ирландскую мафию, в то время как мафия внедряет своего человека в полицию. Оба лагеря пытаются вычислить предателя в своих рядах, что приводит к кровавой развязке."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-departed",
        "rating": 4.1
      }
    ],
    "id": "de93a71a-6bbb-5cc2-b98f-99e18bd4bbe5"
  },
  {
    "title": "Ванильное небо",
    "originalTitle": "Vanilla Sky",
    "year": 2001,
    "description": "Богатый издатель переживает крушение реальности после автомобильной аварии.",
    "posterUrl": "https://avatars.mds.yandex.net/get-kinopoisk-image/4774061/d2d4a29d-cd66-4ac3-bb6e-57fb51de26ab/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0259711",
        "rating": 6.9,
        "genres": [
          "Fantasy",
          "Mystery",
          "Romance"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "476",
        "rating": 7.4,
        "genres": [
          "Фантастика",
          "Триллер",
          "Драма"
        ],
        "description": "Дэвид Эймс — богатый и успешный издатель, чья жизнь меняется после автомобильной аварии, устроенной его ревнивой любовницей. Он оказывается в странном мире, где реальность смешивается с кошмарами, и пытается понять, что с ним происходит."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "vanilla-sky",
        "rating": 3.5
      }
    ],
    "id": "231d8a8b-fe4b-5af0-b0b9-cc126cb74182"
  },
  {
    "title": "Возвращение",
    "originalTitle": "Cashback",
    "year": 2006,
    "description": "Переживая болезненное расставание с любимой, Бен впадает в бессонницу. В освободившиеся 8 часов он начинает работать в ночную смену в местном супермаркете, где главной задачей сотрудников является убивание времени. Неожиданно Бен обнаруживает в себе необычную способность останавливать время, что даёт толчок его художественному таланту.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/ru/7/78/Cashback.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0460740",
        "rating": 7.1,
        "genres": [
          "Comedy",
          "Drama",
          "Fantasy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "478",
        "rating": 7.3,
        "genres": [
          "Драма",
          "Мелодрама",
          "Комедия",
          "Фэнтези"
        ],
        "description": "После болезненного расставания с девушкой Бен страдает от бессонницы. Чтобы занять себя, он устраивается на ночную смену в супермаркет, где обнаруживает удивительную способность останавливать время. Это даёт ему возможность по-новому взглянуть на жизнь и искусство."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "cashback",
        "rating": 3.4
      }
    ],
    "id": "5a0ae0a7-1ad3-5bd5-a549-10095e460997"
  },
  {
    "title": "Константин: Повелитель тьмы",
    "originalTitle": "Constantine",
    "year": 2005,
    "description": "Экзорцист Джон Константин сражается с демонами между небом и адом.",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZKHcEG-Uo5kgibB7M62hLXu4PhUe-dzaPlQ&s",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0360486",
        "rating": 7,
        "genres": [
          "Action",
          "Fantasy",
          "Horror"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "479",
        "rating": 7.2,
        "genres": [
          "Фантастика",
          "Ужасы",
          "Фэнтези"
        ],
        "description": "Джон Константин — экзорцист, который может видеть ангелов и демонов, скрывающихся среди людей. Когда полицейская Анджела Додсон обращается к нему за помощью в расследовании смерти своей сестры, Константин оказывается втянут в битву между небом и адом."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "constantine",
        "rating": 3.3
      }
    ],
    "id": "cd36352b-a88b-5f38-b844-f4e066db3975"
  },
  {
    "title": "Самый лучший фильм 3-ДЭ",
    "originalTitle": "Самый лучший фильм 3-ДЭ",
    "year": 2011,
    "description": "Продолжение пародийной комедии о российском кино. Фильм высмеивает клише и штампы современного кинематографа через гротескные ситуации и нелепых персонажей.",
    "posterUrl": "https://avatars.mds.yandex.net/get-kinopoisk-image/6201401/6ddcc17e-1b7e-4662-9cc3-bd6bdce78020/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt1937109",
        "rating": 3.2,
        "genres": [
          "Comedy",
          "Parody"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "462682",
        "rating": 4.1,
        "genres": [
          "Комедия",
          "Пародия"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-best-movie-3d",
        "rating": 2.8,
        "genres": [
          "Comedy"
        ]
      }
    ],
    "id": "5cfb93d3-12ed-509d-81ac-38b8f9308614"
  },
  {
    "title": "Шестой день",
    "originalTitle": "The 6th Day",
    "year": 2000,
    "description": "В будущем клонирование людей запрещено, но герой обнаруживает, что его уже клонировали. Фильм исследует этические дилеммы клонирования через призму экшн-сюжета.",
    "posterUrl": "https://avatars.mds.yandex.net/get-kinopoisk-image/4486454/bf6ee782-f65a-40e7-992a-231ce1a88cbe/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0216216",
        "rating": 5.9,
        "genres": [
          "Action",
          "Sci-Fi",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "588",
        "rating": 6.8,
        "genres": [
          "Фантастика",
          "Боевик",
          "Триллер"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-6th-day",
        "rating": 5.7,
        "genres": [
          "Science Fiction",
          "Action"
        ]
      }
    ],
    "id": "5c2aca75-2604-5512-8a88-f0c995016bff"
  },
  {
    "title": "Бегущий по лезвию 2049",
    "originalTitle": "Blade Runner 2049",
    "year": 2017,
    "description": "Продолжение культового фильма о будущем, где люди сосуществуют с репликантами. Визуально потрясающий нео-нуар с философскими вопросами о природе человечности.",
    "posterUrl": "https://m.media-amazon.com/images/M/MV5BNzA1Njg4NzYxOV5BMl5BanBnXkFtZTgwODk5NjU3MzI@._V1_FMjpg_UX1000_.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt1856101",
        "rating": 8,
        "genres": [
          "Action",
          "Drama",
          "Mystery"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "589290",
        "rating": 7.5,
        "genres": [
          "Фантастика",
          "Драма",
          "Детектив"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "blade-runner-2049",
        "rating": 4.1,
        "genres": [
          "Science Fiction",
          "Drama"
        ]
      }
    ],
    "id": "3f80fad2-d229-5ee4-85b0-723915f071e0"
  },
  {
    "title": "Яркость",
    "originalTitle": "Bright",
    "year": 2017,
    "description": "В альтернативном Лос-Анджелесе люди, орки и эльфы сосуществуют, а полицейский-человек и его напарник-орк находят магический артефакт. Необычный микс полицейского боевика и фэнтези.",
    "posterUrl": "https://kinopoisk-ru.clstorage.net/d29GX8402/d97dbfeSwH/uZUJqETOMio-oYTfxTY6MG86xPmFHVRK40RBCc3rHuZVUrzHuR6fk3ztRYwNoMEnVlXssEymWJZBaCLfTm8zS_vBS60bhX0lP__Ll5E7Zm0nJc-rkAEcHKdZUlSWtDHWfWCVtZ8ht7NQjAPOQ7eafAAV_rxG7FfbVn5QuAwORAKdmw-MW-hqFhyE8vP8FAkDUlPk_6VdQX36HGYrxfwn-H5Dub-VGYmjfIM43nXKkGEoDs2kXdV_lmZ8Tq5WJWkhup4NolL3eBMukMjvyRE5PFVBwdKDQndu3RNoEcvwI-dJTaSIlhi4lXKDMM132J92HCjrgUfddr5lamaIYyRMLYSNGqJ9-0kjFIPgxMkcKARFctjwtnpiae04TQrt4DT9aVa1uoMik5FpmjrtRPyefAIK3JBA3UWDcFxGjUcaZTaovSyrUux2HSia58DQOQoCb17YyqdRd0TPImka6ewj-FBLtIKFMZOsXaY66VPBh14HH8SVf81utmhYbZ5jO3kPi4UPp3z3RDUUmuXA4QoZG09OxMaDU0dt0Q55A-DIPd9-Ra6ZlBq7mEiWJdZd7YhPAzDAhH_SWbNoeF--fBhXNbaGF7Ng_EgFE5rP5ccvNDJxX_zIiH5aXv0ETBLW1TvPXUeTn6g0lKdXswPPePq9TyAL54l8xlmadVhKiUA3VieYvRuCR89wExuH8vLvFSoSZW7v0KZfXWHuAlIpyckI6G5LvLqDIruXdKgB63nNglI4OOWcdddmhElZWaxLHVkMnIE0s0XKfTQ_t_DWwx8yEXhYxMWwQWJX2QhBFeL-G8Bkb7-EuSSagneVOsx23IBACB_fu0LLfaVDbHyqTQ9BEbeTEL5GzHsvPpTY9vQrCDdmUcHln1BUTdgsUDLkwyzGSVmRqLI-jZJdtAPjcfaUXQI9y4po8HqaUkxcr0oaQQurpT-xR-R5Niurze_gNy0CR3Hr7r10RXnGMEMS88As321VhZK5IZW3To0a03_9mUQnEf-cfdZFnlVse7FpMEYJi5s2hlX2fx01uPjOwAAdB15B49aEWnpK7QtSEub0JvpzS72MgCCIoGGXMslF1ppvLzH0qWjoW69QRlylQQNlCoG9LKVU214FD4rv694gByNdeNvdnH12XOE4fCLa6Bv_X3axhqohurVMsTLRd_GaXCY5-It_zWymS2hWingidheqnDKEXMl3DRCm8_zrAR0RWljD5IF2eGblAUgJ6ugc7n9QmZCUNJSSapQi10HSoV8DL-a0Rc9RkH5AbYZeGUcAiL0cmEznUxYKvujOyxkwBW9D48SWQHpV9iRtEfrQCtBJToOokwCGv3OENfVf3qZfOh_fvWPyd4VQfkurezV1DYWAH5tM6H8zPpT4x8ALChxcfsfYmlVAYdUBRDjo7wv8WEuHqb0ymrVQlAH_eNWFUgMY35loxWyycVlWiksyQBSitQSbU_9JCBa75cvtLxAnX1rr77J7Un79EXMu78cXx31JpJ2IPo6_bps931b-pV4XPsOKR9N5mV1BVoJ_EGUquJYxmGbQTiYYmP33yTU9AGBxwO6XWXlj5z9PLu7KI_hTa7yypyOWhEiSANVR9oVPNwjrgkXyX5FLZkOgbQFqA6qVGIxB_FATP5fO7-opMQNQQOnzuEhZZ9YCZxL57wvGRFWdgJM2uZxzsxvNVtOWfwQJ5KlbzXaEV0hAqm4sVC-_gSewRvJrIAio3dT2Li8EVX7I6qVGd1jWAXAoxuk8_HtsnL6fA5WQb6EY8WTSl0wYLuGwVex_lElGYoJ8NGQfrpszkHPfVBM0hMP-0D4NNGdQwPO7cHdawRpkBenjAOFRVaOBigWRsE2uGddy15RDKTfIpFf-eZlqbEuGQSJBIJafJYdVyk4GDJ760M8cKjxBVf33klt1de4ZWznO1QnKTmKupbw1jrZ_pAz0fNq0bBwWwKBozU-WaXpCtWIfQAWimRekcPpfMT-o2cPMIicwckfA0YddXH7dGmw6xPIewlhjuo2YOZyabI0uzEPwn1cGDumcf8htt2hCZqFHNHofqqcas1DLSCkdlsD2zBk4DV5O5N6QVWpj8wNTKfrRFM9mR7KAqgGko06uPtJS1LlsIi_NvE3Reb5qZGW3fj1gKYutOJ11814lMYTw5M8rFhZdd-HvhVR0edozbhrT_h3jcW64i5gDnLd7iBvueN-QWwoC4blY5WSEc0l3vkEsbgq4th-mUvpoAhm8yfXtCyY7UV_F6bhxRlXlC34Jyc4c2HJxjY-TMoqgWpcs9Uf6l0YrKvq1ZuhZg1BNfqFUMlELqrE5u2HMaBE7isD_0DYNME526eiEdH1C_QtBJtLTLNpsaK2skzqnnF60Gete1YdEAxP6smnxeqd0TV2yQBtoAqOyGYBY62wOFqPE7dI_Jjh_XcXFtFBFR_wGcjn26yTqZmSRq6YGhrZXhwf3cdimcQEKzJhqyXGHSmVJpV80aiqOsxuFXO1LCiC_-MLpGiwwR0zB5r1dUmHNJ1MJ9Ocg_lt4paeEO6igSqAGy03sgnIPPeiYQv1EnkFFaKxjB1IjtZI3u0frTg4yn-7-8D4vI09k-N2Qelph7xFlFsb2OcNlZLGhnSK3pF6QMdVw6LRWHA3HilnsSqBsTF2BfgNoE4eMDKdm-2UVIoDJ58oCCy9PU_jIlFBBRNACcwPG8Qv4a3SEqKoUs5FTrwzpUuOiZC85wpt4yV-vXWF3o3osZBedhAiqTv9wFR6B4_DIMBkveVnk8ZxGRnzbOVIszOUD3ERbo72mG7a6T6kn-3_vgWwlLOWhbup1sWxBe6BaBWspopIeo1Dbaz8tnfLk5jEYE05eyOqCZ0paxA1ZMvnUIOV_T5SPojmwkXKBAOtczL9_JzzWgGHqVLNFRGmVTS9pL6yhFYxSyXkUIojk3vQdLzl9TsjyoV1kf90ZXgzN0h74WGmPjZgYrKZ3kTHTdu-WUgILzZlc0E2UbVw",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt5519340",
        "rating": 6.3,
        "genres": [
          "Action",
          "Crime",
          "Fantasy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1045582",
        "rating": 6.1,
        "genres": [
          "Фэнтези",
          "Боевик",
          "Криминал"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "bright-2017",
        "rating": 2.9,
        "genres": [
          "Fantasy",
          "Action"
        ]
      }
    ],
    "id": ""
  },
  {
    "title": "Из Парижа с любовью",
    "originalTitle": "From Paris with Love",
    "year": 2010,
    "description": "Молодой сотрудник посольства в Париже оказывается втянут в опасные операции вместе с безбашенным агентом. Динамичный боевик с Джоном Траволтой в главной роли.",
    "posterUrl": "https://kinopoisk-ru.clstorage.net/d29GX8402/d97dbfeSwH/uZUJqETOMio-oYTfxTY6MG86xPmFHVRK40RFFNerXLkMEeTf_0GfxCnyRIkFoMkgXEO55E2oDscRaGuGTzI3UP_HT_8Fjy8kY_2ZlpQgamAnS_XdsHBsYMUgbSnt8xn-Ekq-hL8DkZ1qqVrLQcauNTY96oFA7XmYcX1eoXoOVj6DoyuMcfN_EzWg-MvRFBUzb13b3pNcZmr9Hn0F4sgJyG9Ao6ykMImGU4EX-0PYuG8dEMmmRe9XkW5vW5NuNEoLhpMUi2PWUjUqluvs3hovPWNZxOmdQVFp_C9LC-LAGsp9T7SYghasnFuIP_hV8J5aHDXFmFb4V75iXmupfRxhC4uCLJtQz3AAEoPs3PU_NBtzTt7JhlBjfMYETxD7yjr5WU6-hqAhvZtbuwLtY9CbfiIc3rRmzl6RdWFVlWQbZRKuoCqxfM9KETmWwf7vGyQff1nb8JtRW3rVBHIkx8o-7mRXnIO1ObikS5A39Wf7iFoDAOeXXu1Sv25TfalkGWUjnbMzkWzTRjU7pujgwws9FltH_N6VS0Br_ixGMffVAeBIWI2Hmj2ppFSnMvVHyahFIC7dql31RqNlX02uZDNABbieGq9960g-FrvbzMk-LCBGQez9l3ZGV9ADeS7S8xjFX22NpKEapKdApxvoZ9yfeQ8vz4Rm-XeEVmdbpnkOVy2CgDq7TPhQEDe85N_PIBc_WnLLzptZY3zGLEkNyfE8xGhSkLySGLGuUZgF1GbPunIlIOSAWtZGhlNqfIJJDHMBiJg5pnrTRQYpg9LoxTMrFG1h48S_Wl1GwA1cDvTKG8t5UIKMtSKWmU2DJN5T6rx0Nzj5q0jyS4VVbGeDaiRTNryiH7hz1mUpOLXI6eEiDBJQVuXpiXRxTdoaTCTV8zTMU0Sfhpc2p7N2hBvPc8q5cyI447d-3USEfW5-llUxSiKghyqZU_xuCxyk_Pf9MSwFU1b8zYVgS0bFAmk37OoEwlhJhqO7ArGmULsfyFPtp1AIP-GXQNRzlm9oVYhGBGsCl7cvgGP0VjIym8_cxiAsEGdc2dObWFV_xB9-GPbCHvhzSq2rmwmEs26lLs15yrN4OxzinWbOUJdCSU2ydBNOHLetC4NazF0qFZfZ0PUOHCx7Ydz_plRfVcUtazXQwgbKVEqeopMFpqRLkifWV8CcQRoP_7ZH0HGfUGBFrVgPWSmWtzmEetRkNx6Z49TMOjcce2bN34B8SWvQA0wT9dIA_HdxnYeFG5meSa8R43_7kGchPuiUZv5tj35EXrdAFGsJjpotsWH0RCAom9DH6R8vDENw8-meZnFs5BFhCuXFIuJ7dp2-tSKQuHSJBM1B3b1CDQzlmVv9bo9xaHuDagRiApygNIJc0FgsPaHk5Mw2Bh58cd_4m2JwQtYNayn18SjFcFWQh7IitLNDkjPsZsCccgo5_L5u5m6QZl5Aq0UZbi-4ug-BePxvBBOz-8zcARAZVG3k3ZlBRHfaGWEX-s0I61t1nJOUPqecVYcYwH7AlEYoHMKkTdNtpUlZbqVmAVILopcovlPXbiExmObW8j0QGFlZ2_O7WWtYxwFaMfPwAuxTVY2zohavnnShENZZ1bZUORPrtk76eYJlR1uCaTJKKL6bK45i_nMOILji588VLA98ceXkhXhZbNIuQgrS6xrrdka9gKMZhIBLiAXKd9a8VxQtx6NaxUWFa3xotVYhcTS5hSyLXN9qEy6W3efMAhYwekbf27x5Z2DnAk4WwOgm2XdHjpyEHJ2OaoEV1Hn0lEUMHfeyQNFlsEZDW4l6P1sSqaccuXLXcw0Ylt_w1xY7H3B6wvGFRlh14QZuNM_pAM9yRIGtnTWJjHiHGPdT3ZB4GjjIikTHcpZTWU6xYAZ1DYuAFJ936nckM5Tw39QpBzhGc-nuskt8Q9EZaAbF_CPBf2SumLw9jbNLsRf0RdSjWyc57b5C9VGzY0h5glYlZg61jRisZddRMTW9--zXHgQyYWTh-LNfVGfdC0QV7N4b_lVPlYKkFLGkTpM29X3wt34MA_e2fPhGk1JfYaBoPFMOjpIlgGzzXiY9i-bCziEXDEJu7MaXV1lV5TN9N8_OBe9xaa6mhTCRlleHP_db86FHBRnBl3baaLZqSW2MegxBDby8PoNV9m8zPJX86_4cJCVtZ8DRvl1SZ-cLaQLp6znFekCZjqgclINjmgXuduGoeBQX4qRt_VORY39KpEI1UC-cjBOPfdJpDhmn0NTGDDc_XWb70qFoVmzWHX4j9twi-l9HhK-AB5i9bqcCzXLot20KKOO2attOolV_WYZ0PFoSoacYkFT-aDIcnMfMxjMYJEBW-cy4SHVs3jBCJ9XpPONwV4aHuQefsneEulyy6R5IxHqv2n7dZtye0arXThIEKiMEKF_0kUCOKTCzcsABwB4XsnGtHRyWeIRaC7m9yDMfXazhaAxtbFPjwbXWt-zZgwTwpJo-XCfdFxCnUEEZyuNhhiZbtZmCzWz5PzqITcCdFrd-6hAfnvfP34zwfYc8ElSsIuXFbWZe7of3Hr-ulo_K8upSdVOhHJZRo9hElsyqYULkUbvXSYSu-Te3BcoMGVD4MW0VHhixiB6J_HBAs1NZJSYpzqngmq0IfFzy5dHOxH7m1fuUqVicl2ffjVCCJWhB5Fx70giOKDB4c8BPTBicdvLpGFxVfAkTyrO_D7vRnKmq5M_tqNPoS7AXuG1QxQd_4Ff6l-NZmddo38fVQqnswene_NxKi6n-er0IBI6dnn_5ItGZFn_IWQ2yNcswkpRrqGGGIy1bIsw8X7ttmM9EsG-SfxWk0J8d5BjDkEkprI7kHzfajQPq9_1wCsMD0daxt-fcVZd3SdPC-DwPOFpb72jliutumyqMth7_4N0FxDHsHr3eZFQblyfdhh7NoqFEaNs33IXNYX67NQsMjtBZNv4uWpUZ_w7eA7wwQTLSkaQhqEwtIdWsxXwY96FezsdxopD5U2ybHs",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt1179034",
        "rating": 6.5,
        "genres": [
          "Action",
          "Crime",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "408878",
        "rating": 6.7,
        "genres": [
          "Боевик",
          "Криминал",
          "Триллер"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "from-paris-with-love",
        "rating": 3,
        "genres": [
          "Action",
          "Thriller"
        ]
      }
    ],
    "id": "28e76770-c17d-5a01-a886-70f7619e9855"
  },
  {
    "title": "Ла-Ла Ленд",
    "originalTitle": "La La Land",
    "year": 2016,
    "description": "История любви джазового музыканта и начинающей актрисы в современном Лос-Анджелесе. Визуально роскошный мюзикл-оммаж классике Голливуда.",
    "posterUrl": "https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt3783958",
        "rating": 8,
        "genres": [
          "Comedy",
          "Drama",
          "Music"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "841081",
        "rating": 7.8,
        "genres": [
          "Мюзикл",
          "Драма",
          "Мелодрама"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "la-la-land",
        "rating": 4.1,
        "genres": [
          "Musical",
          "Romance"
        ]
      }
    ],
    "id": "4c2fe69a-b257-53aa-bfe0-f29a8fb346e1"
  },
  {
    "title": "Выстрел в пустоту",
    "originalTitle": "Shot Caller",
    "year": 2017,
    "description": "Успешный бизнесмен попадает в тюрьму и вынужден стать криминальным авторитетом, чтобы выжить.",
    "posterUrl": "https://a.ltrbxd.com/resized/film-poster/2/6/9/1/8/9/269189-shot-caller-0-1000-0-1500-crop.jpg?v=bd5ee04662",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt4633690",
        "rating": 7.3,
        "genres": [
          "Crime",
          "Drama",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1045589",
        "rating": 7.4,
        "genres": [
          "Криминал",
          "Драма",
          "Триллер"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "shot-caller-2017",
        "rating": 3.5,
        "genres": [
          "Crime",
          "Drama",
          "Thriller"
        ]
      }
    ],
    "id": "94fd86f6-560a-5fac-a3bf-2c10cf101fc1"
  },
  {
    "title": "Остров проклятых",
    "originalTitle": "Shutter Island",
    "year": 2010,
    "description": "Два американских маршала расследуют исчезновение пациентки из психиатрической лечебницы на отдалённом острове.",
    "posterUrl": "https://m.media-amazon.com/images/M/MV5BYzhiNDkyNzktNTZmYS00ZTBkLTk2MDAtM2U0YjU1MzgxZjgzXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt1130884",
        "rating": 8.2,
        "genres": [
          "Mystery",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "462360",
        "rating": 8.1,
        "genres": [
          "Детектив",
          "Триллер",
          "Драма"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "shutter-island-2010",
        "rating": 4,
        "genres": [
          "Mystery",
          "Thriller"
        ]
      }
    ],
    "id": "50ad3446-7773-593e-97aa-6a3ddc71448b"
  },
  {
    "title": "Маяк",
    "originalTitle": "The Lighthouse",
    "year": 2019,
    "description": "Два смотрителя маяка в конце XIX века постепенно сходят с ума от изоляции и странных событий.",
    "posterUrl": "https://m.media-amazon.com/images/M/MV5BZmE0MGJhNmYtOWNjYi00Njc5LWE2YjEtMWMxZTVmODUwMmMxXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt7984734",
        "rating": 7.5,
        "genres": [
          "Drama",
          "Fantasy",
          "Horror"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1219149",
        "rating": 7.1,
        "genres": [
          "Ужасы",
          "Драма",
          "Триллер"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-lighthouse-2019",
        "rating": 4.1,
        "genres": [
          "Horror",
          "Drama"
        ]
      }
    ],
    "id": "2722dffc-352d-5b7d-a2b5-cdf031915a07"
  },
  {
    "title": "Невероятная жизнь Уолтера Митти",
    "originalTitle": "The Secret Life of Walter Mitty",
    "year": 2013,
    "description": "Скромный сотрудник журнала отправляется в невероятное путешествие, чтобы найти пропавшую фотографию.",
    "posterUrl": "https://kinopoisk-ru.clstorage.net/d29GX8402/d97dbfeSwH/uZUJqETOMio-oYTfxTY6MG86xPmFHVRK40RBCc3rHuZVUrzHuR6fk3ztQI4DrcEjX1XtsRioBMYTPCKGGWFhS_vMG_0bhH9-av-dx5RraW0vJMv5wgscHKdZUlSWtDHWfWCVtZ8ht7NQjAPOQ7eafAAV_rxG7FfbVn5QuAwORAKdmw-MW-hqFhyE8vP8FAkDUlPk_6VdQX36HGYrxfwn-H5Dub-VGYmjfIM43nXKkGEoDs2kXdV_lmZ8Tq5WJWkhup4NolL3eBMukMjvyRE5PFVBwdKDQndu3RNoEcvwI-dJTaSIlhi4lXKDMM132J92HCjrgUfddr5lamaIYyRMLYSNGqJ9-0kjFIPgxMkcKARFctjwtnpiae04TQrt4DT9aVa1uoMik5FpmjrtRPyefAIK3JBA3UWDcFxGjUcaZTaovSyrUux2HSia58DQOQoCb17YyqdRd0TPImka6ewj-FBLtIKFMZOsXaY66VPBh14HH8SVf81utmhYbZ5jO3kPi4UPp3z3RDUUmuXA4QoZG09OxMaDU0dt0Q55A-DIPd9-Ra6ZlBq7mEiWJdZd7YhPAzDAhH_SWbNoeF--fBhXNbaGF7Ng_EgFE5rP5ccvNDJxX_zIiH5aXv0ETBLW1TvPXUeTn6g0lKdXswPPePq9TyAL54l8xlmadVhKiUA3VieYvRuCR89wExuH8vLvFSoSZW7v0KZfXWHuAlIpyckI6G5LvLqDIruXdKgB63nNglI4OOWcdddmhElZWaxLHVkMnIE0s0XKfTQ_t_DWwx8yEXhYxMWwQWJX2QhBFeL-G8Bkb7-EuSSagneVOsx23IBACB_fu0LLfaVDbHyqTQ9BEbeTEL5GzHsvPpTY9vQrCDdmUcHln1BUTdgsUDLkwyzGSVmRqLI-jZJdtAPjcfaUXQI9y4po8HqaUkxcr0oaQQurpT-xR-R5Niurze_gNy0CR3Hr7r10RXnGMEMS88As321VhZK5IZW3To0a03_9mUQnEf-cfdZFnlVse7FpMEYJi5s2hlX2fx01uPjOwAAdB15B49aEWnpK7QtSEub0JvpzS72MgCCIoGGXMslF1ppvLzH0qWjoW69QRlylQQNlCoG9LKVU214FD4rv694gByNdeNvdnH12XOE4fCLa6Bv_X3axhqohurVMsTLRd_GaXCY5-It_zWymS2hWingidheqnDKEXMl3DRCm8_zrAR0RWljD5IF2eGblAUgJ6ugc7n9QmZCUNJSSapQi10HSoV8DL-a0Rc9RkH5AbYZeGUcAiL0cmEznUxYKvujOyxkwBW9D48SWQHpV9iRtEfrQCtBJToOokwCGv3OENfVf3qZfOh_fvWPyd4VQfkurezV1DYWAH5tM6H8zPpT4x8ALChxcfsfYmlVAYdUBRDjo7wv8WEuHqb0ymrVQlAH_eNWFUgMY35loxWyycVlWiksyQBSitQSbU_9JCBa75cvtLxAnX1rr77J7Un79EXMu78cXx31JpJ2IPo6_bps931b-pV4XPsOKR9N5mV1BVoJ_EGUquJYxmGbQTiYYmP33yTU9AGBxwO6XWXlj5z9PLu7KI_hTa7yypyOWhEiSANVR9oVPNwjrgkXyX5FLZkOgbQFqA6qVGIxB_FATP5fO7-opMQNQQOnzuEhZZ9YCZxL57wvGRFWdgJM2uZxzsxvNVtOWfwQJ5KlbzXaEV0hAqm4sVC-_gSewRvJrIAio3dT2Li8EVX7I6qVGd1jWAXAoxuk8_HtsnL6fA5WQb6EY8WTSl0wYLuGwVex_lElGYoJ8NGQfrpszkHPfVBM0hMP-0D4NNGdQwPO7cHdawRpkBenjAOFRVaOBigWRsE2uGddy15RDKTfIpFf-eZlqbEuGQSJBIJafJYdVyk4GDJ760M8cKjxBVf33klt1de4ZWznO1QnKTmKupbw1jrZ_pAz0fNq0bBwWwKBozU-WaXpCtWIfQAWimRekcPpfMT-o2cPMIicwckfA0YddXH7dGmw6xPIewlhjuo2YOZyabI0uzEPwn1cGDumcf8htt2hCZqFHNHofqqcas1DLSCkdlsD2zBk4DV5O5N6QVWpj8wNTKfrRFM9mR7KAqgGko06uPtJS1LlsIi_NvE3Reb5qZGW3fj1gKYutOJ11814lMYTw5M8rFhZdd-HvhVR0edozbhrT_h3jcW64i5gDnLd7iBvueN-QWwoC4blY5WSEc0l3vkEsbgq4th-mUvpoAhm8yfXtCyY7UV_F6bhxRlXlC34Jyc4c2HJxjY-TMoqgWpcs9Uf6l0YrKvq1ZuhZg1BNfqFUMlELqrE5u2HMaBE7isD_0DYNME526eiEdH1C_QtBJtLTLNpsaK2skzqnnF60Gete1YdEAxP6smnxeqd0TV2yQBtoAqOyGYBY62wOFqPE7dI_Jjh_XcXFtFBFR_wGcjn26yTqZmSRq6YGhrZXhwf3cdimcQEKzJhqyXGHSmVJpV80aiqOsxuFXO1LCiC_-MLpGiwwR0zB5r1dUmHNJ1MJ9Ocg_lt4paeEO6igSqAGy03sgnIPPeiYQv1EnkFFaKxjB1IjtZI3u0frTg4yn-7-8D4vI09k-N2Qelph7xFlFsb2OcNlZLGhnSK3pF6QMdVw6LRWHA3HilnsSqBsTF2BfgNoE4eMDKdm-2UVIoDJ58oCCy9PU_jIlFBBRNACcwPG8Qv4a3SEqKoUs5FTrwzpUuOiZC85wpt4yV-vXWF3o3osZBedhAiqTv9wFR6B4_DIMBkveVnk8ZxGRnzbOVIszOUD3ERbo72mG7a6T6kn-3_vgWwlLOWhbup1sWxBe6BaBWspopIeo1Dbaz8tnfLk5jEYE05eyOqCZ0paxA1ZMvnUIOV_T5SPojmwkXKBAOtczL9_JzzWgGHqVLNFRGmVTS9pL6yhFYxSyXkUIojk3vQdLzl9TsjyoV1kf90ZXgzN0h74WGmPjZgYrKZ3kTHTdu-WUgILzZlc0E2UbVw",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0359950",
        "rating": 7.3,
        "genres": [
          "Adventure",
          "Comedy",
          "Drama"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "677683",
        "rating": 7.8,
        "genres": [
          "Приключения",
          "Драма",
          "Комедия"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-secret-life-of-walter-mitty-2013",
        "rating": 3.6,
        "genres": [
          "Adventure",
          "Comedy"
        ]
      }
    ],
    "id": "98f34ef9-d561-5fb5-81df-1993e8521e09"
  },
  {
    "title": "Весёлые каникулы",
    "originalTitle": "Get the Gringo",
    "year": 2012,
    "description": "Российская комедия о приключениях компании друзей во время летнего отдыха.",
    "posterUrl": "https://kinopoisk-ru.clstorage.net/d29GX8402/d97dbfeSwH/uZUJqETOMio-oYTfxTY6MG86xPmFHVRK40RFFNerX78IGeLa41zMlSnyRIkEqMgtW0i6sEyoC8EUamnRHmI7B__DSKxT3yx3OLSFlZRoJmEiJPXDsHNxcNg7Yyfqyhn-Sw-8g74cjptwsR-XRuyuSk4iybd98E6wSV55tmoAWzOXuCqfc_pSJA692PTJLRIecWzj7bNQXXrSA103xsUi7n1ytp6WB72Da4g32nbusFwUCeSUWvVMnkBBa7NYFGEvor0aoHTodwkoou7n7iIcJH9g5_KEXkBN0QJsAcjFKv1_YLmJoiGbpnGAPvJ1-Jh6IQjBmGTmW55vTVqDYgdJBKKwC5hk224rHZr74N4JOT9ZcPDopEVRf8Q4RwXT3CDdTES4g7wDrLd2gA3PYM64fwU26INI1m2XQFplvV4eTgC7lSmeTvduEQyx7s38Ex0vXXzn7Z1YUEfCK0c45-Ag2Vt5oaG5FrSySZAm-njKk2whF_S6a-5Om25BV5ViHkwAiqY6h27nch0os97k4j8NNlRY-cqzVkpc0wBvDPLQP-ZVVa6wvTmwo0mPEf946qFMPjTagFbtVo9ySlulZR5mJayDF65Q9koTI57D1841OCdiRf_akFR3Wu8uQDPt9Rn_cEKbsJ4Cl65KmxHWZcq0ewIb25J41lq-VXljs20DWzKEuQmORMdZCw2_xOjdMyYcfVnM_aNYWH_EOG8Dzu4b23F1pK2GMZW7Q4ouyFnLp14JMdS5fOp1j1d8bpRJM1kWqLMRjVnxch4bofve6jk1IFZu39WpfFtB_j5OFs3TIPx-ZKa_thavnHSWNelT_oJYDyPMpFf4UYJUemiPSBBxNp-HK6tH-Hc-NLDNxOsdJAdQU-jThEp1bfUkWQbn8hnTeU6yorw0u61erTLWQt6iXQg2zL5Lzn6NVVJqll0vZC-Lmw6eZthdNRaU3PD1ATcnR1DoyqBGYVf-O0Ej9MsA43dFv7uZGI-7S4sN0kX-hUMrHMu8a_B3ukdAbL1DPFEOq6w-m3_oVQ0vuuPD3jomJ1Jk4u--WFlJxzpcNNvRKPlNbryQkTiEjl61E-NA1KJXAy_ov2HWbZlGbU2leQ5GK7WMJL980W0GN53v1dIJCBdueN_qkmVVQ-07biH29yjhf0m8o5gwiKxJkCTqW_qoeDoO-6JK93O4Tn9krWYiWjyArT6Ne_F1PyqW4e_WMDw8XnjY-7JDfVXTLkAG0NI450lqh6C9JpaTc5IZ3G7Sk3QcNcq1aNZdpF5RQLZ8OkEOoLUTmU7qVR89oOPcxRUZJE5AzsWEXWdt1BpSK8nCL8VXZoCghBavmlWvP8lA7LVZORn4uGXrXqdeXmyTSBBRB6unKYB913EDMbXZ6OYwMA1cf8_plVhjbPooTiHq0hvPcG2jrb0Rr75emCT-YcuoeAkezaFC3kWnQUlaqGA_TAuGgzO7fvNdNBmby_fOIAcbW1fT0rBaQFjPJFor1N0n715Gg6GpN7OtcY4x1U3TqHA9POifWP1wpHRmXYZuHFQ3opkenEHYdjU8ueDq1A47G1pa5-2eeFh34DlCEPLUGuVZTqOwiQGbpXOvF91b9L1SLy3ntkr-WbBTSkOzSRNnL4GFEp9x6V8oE6jA7uUzEydNf8_TiUZ5RdQsbQjJ9QH9XmuwgLoAlI5tkD7IR9q-WCwA2Zpf6maMVER4gH4sdBSdggyYdNd-MQ6m7tHlMAQdcnn46bZ_eHvYGUEE1ecCwWxqsbOmJ5GXY7E32FnUnHA-GOmqTvByrGFpR7NCAGo-u5IuqEb5digQkO7T8isQMF1zxPScRkdEzR9FJPfoA-d6b7K8lz64g2GjMdV6_rV0Aw7MlXb0ZLtHfF2mehpTEKSwCaBg_EssObvs_N0oLwx6Rc3fg3FKYPsvWiLF4hbEdGKSk6IfsIdekAfaeei8RyAzzbBC8laYYkxMkUkscAOnjgSsU-52Ciy9xffuKxgPcGLa15VwXkjfI0gO1ss0_EtIuai4B5m7SZUl-3jQmFMFGPeqSsxbj0J9W4lrEmk2p7UbkX_nUgU7tfPqwDInHE5B0NqrVFZF7RtwN_ToJOJabJ-TnCa9m3uMMfJ69ptFPBHtnGvGeaFnRU2FRwBZJKSHNYp83lc0LrTt8OkCGi9nbtn2vH1cTt8ZSCPBzgHecGe2pLQLkZ5uuCzIY9uJTAMA479Y3V6aQEx7om84YDWGpwWncPZzMhOR39zWOgo8fV7Yzb9iaUrUKF404NE2xU9CsbmVI4qSULURz0DfgFMWHty-Stp4h3N6e7FNDmk_u5ourG_fXzMvlOTLzjo1E2ZD6M-he0lp1CBzCOTyA9tWbaG7vRqKlV-sMutk36NAAjflt0PZWLxKXX-uYCdtLbmTBaRe9HMeH7Dczs83BgxCe-D_q3d1buEcUiLtwR3HeWCAjr8DvL9clDnLWve3Vx0Y559u2Fq5TltYqlY7UQKCtg-sZuV3PRa9y-j-Fic8QHfk65ZrQWLDIXw08OYc-0VUpI2xNJi_dKAM0lHXll4hK9-WVfl2h1VdXa5EG0c-m5IMv27NTgY7msPo3CARI3Jm_daod1Vk2jhjMOTWK-V4UJKpogS3rW-xAux83qNzPC_lpmfnTZt0TXa1VARgJ6GuKLNu-k4TP7DYzeMzBzZyYc_tpmdgbe0OZwXp6RbZWluEm5EwsrxOlBfjTfOJUTgA6aJ970mWXEljtWgFSjCjnDqzWPBSKjem3_XoCCYZeHXHyYlIR3jhAWIu9e89y3dXp5ObJZWGWLc9_XzThVIYKeacQvlfn0JteJ9bGVskjZ07j2_3fjEph9PT9zwtB01E5PCyXHBK5SNkBcjHGttUdJmAmTWmp1e3HP9V1pdnDwPkmkzKVLBAf2q0VAxNHp-xDKVc534pCr399u4oKjl5QtrtlXprSN8CeDLN1yvjflewrbwCvb5qjQXYfc62YQAv6Zt280aEY0M",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt1567609",
        "rating": 6.9,
        "genres": [
          "Action",
          "Crime",
          "Drama"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "573759",
        "rating": 7.1,
        "genres": [
          "Боевик",
          "Криминал",
          "Драма"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "get-the-gringo",
        "rating": 3.2,
        "genres": [
          "Action",
          "Crime"
        ]
      }
    ],
    "id": "b813c1b6-22c3-5ea8-822d-ad8c79d0c0ee"
  },
  {
    "title": "Всё самое лучшее",
    "originalTitle": "All Good Things",
    "year": 2010,
    "description": "Наследник одной из самых богатых семей Нью-Йорка, сделавшей состояние на недвижимости, влюбляется в девушка не из своего круга. Их романтические отношения развиваются по вполне обыденному сценарию, кроме одного - девушка не знает, что у ее парня серьезные психические проблемы. В конце концов, девушка исчезает, проходит 20 лет прежде чем расследование снова возобновят, что закончится смертью для причастных к этому делу людей.",
    "posterUrl": "https://a.ltrbxd.com/resized/film-poster/1/8/8/4/7/18847-all-good-things-0-1000-0-1500-crop.jpg?v=22352c36e2",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt1178663",
        "rating": 6.4,
        "genres": [
          "Drama",
          "Mystery",
          "Romance"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "408878",
        "rating": 6.7,
        "genres": [
          "Драма",
          "Триллер",
          "Мелодрама"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "all-good-things",
        "rating": 3,
        "genres": [
          "Drama",
          "Mystery"
        ]
      }
    ],
    "id": "b56a6058-88d9-5191-b9fd-82b8f0ba12bb"
  },
  {
    "title": "Интерстеллар",
    "originalTitle": "Interstellar",
    "year": 2014,
    "description": "Группа исследователей совершает путешествие через червоточину в космосе в поисках нового дома для человечества.",
    "posterUrl": "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0816692",
        "rating": 8.6,
        "genres": [
          "Adventure",
          "Drama",
          "Sci-Fi"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "258687",
        "rating": 8.6,
        "genres": [
          "Фантастика",
          "Драма",
          "Приключения"
        ]
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "interstellar-2014",
        "rating": 4.2,
        "genres": [
          "Science Fiction",
          "Drama"
        ]
      }
    ],
    "id": "8c3e794a-ebc6-5c50-84b8-649955c52e70"
  },
  {
    "title": "Майор Гром: Чумной Доктор",
    "originalTitle": "Mayor Grom: Plague Doctor",
    "year": 2021,
    "description": "Первый фильм киновселенной Bubble, где майор полиции Игорь Гром сталкивается с таинственным мстителем в маске Чумного Доктора.",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4bueXwukX8BxeYS7VYMDuqgNZjYjXhsR_kQ&s",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt11704112",
        "rating": 6.3,
        "genres": [
          "Action",
          "Crime",
          "Drama"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1219149",
        "rating": 6.8,
        "genres": [
          "Боевик",
          "Криминал",
          "Драма"
        ],
        "description": "Игорь Гром — опытный следователь из Петербурга, известный своим пренебрежением к бюрократии и умением раскрывать самые сложные преступления. Когда в городе появляется таинственный преступник, называющий себя Чумным Доктором, Гром вынужден выйти на тропу войны."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "mayor-grom-plague-doctor",
        "rating": 3.1,
        "genres": [
          "Action",
          "Crime"
        ]
      }
    ],
    "id": "847013a5-7203-512f-a0b8-d008e7759610"
  },
  {
    "title": "Майор Гром: Трудное детство",
    "originalTitle": "Mayor Grom: Trudnoye detstvo",
    "year": 2024,
    "description": "Приквел о юности Игоря Грома, где он впервые сталкивается с несправедливостью и принимает решение стать полицейским.",
    "posterUrl": "https://a.ltrbxd.com/resized/film-poster/4/5/8/5/1/4/458514-major-grom-plague-doctor-0-1000-0-1500-crop.jpg?v=3e3ad61ae4",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt12345678",
        "rating": 7.2,
        "genres": [
          "Action",
          "Crime",
          "Adventure"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1234567",
        "rating": 7.5,
        "genres": [
          "Боевик",
          "Криминал",
          "Приключения"
        ],
        "description": "Молодой Игорь Гром сталкивается с несправедливостью в родном городе, что заставляет его пересмотреть свои взгляды на жизнь и выбрать путь служения закону."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "major-grom-plague-doctor",
        "rating": 3.8,
        "genres": [
          "Action",
          "Crime"
        ]
      }
    ],
    "id": "bfe8c670-6eeb-5fea-a9ca-3065d9ff79e8"
  },
  {
    "title": "Ужин по-американски",
    "originalTitle": "Dinner in America",
    "year": 2020,
    "description": "История о панк-рокере, который скрывается от полиции, и девушке, которая становится его невольной сообщницей.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/en/5/5b/Dinner_in_America.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt8262802",
        "rating": 7,
        "genres": [
          "Comedy",
          "Drama",
          "Romance"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1234569",
        "rating": 7.3,
        "genres": [
          "Комедия",
          "Драма",
          "Мелодрама"
        ],
        "description": "Неожиданная встреча между панк-музыкантом и молодой женщиной приводит к серии безумных приключений, которые меняют их жизни."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "dinner-in-america",
        "rating": 3.7,
        "genres": [
          "Comedy",
          "Drama"
        ]
      }
    ],
    "id": "9da6aecb-0e39-5e2a-9c88-8f6d4a57f8d8"
  },
  {
    "title": "RRR",
    "originalTitle": "RRR",
    "year": 2022,
    "description": "Эпическая история о двух легендарных индийских революционерах и их дружбе во времена британского колониального правления.",
    "posterUrl": "https://m.media-amazon.com/images/M/MV5BODUwNDNjYzctODUxNy00ZTA2LWIyYTEtMDc5Y2E5ZjBmNTMzXkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_FMjpg_UX1000_.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt8178634",
        "rating": 7.9,
        "genres": [
          "Action",
          "Drama",
          "History"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1234571",
        "rating": 8.2,
        "genres": [
          "Боевик",
          "Драма",
          "Исторический"
        ],
        "description": "Грандиозный индийский блокбастер о дружбе двух революционеров, боровшихся против британского колониализма."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "rrr",
        "rating": 4.3,
        "genres": [
          "Action",
          "Drama"
        ]
      }
    ],
    "id": "bd7279fa-2805-5391-a2b1-c6fa5850304d"
  },
  {
    "title": "Субботний вечер",
    "originalTitle": "Saturday Night",
    "year": 2024,
    "description": "История о группе друзей, чья жизнь меняется во время одного безумного вечера.",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQryWAMpbplcJ5_zuQtNnbadnSoWn4pJQHJJA&s",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt12345680",
        "rating": 6.5,
        "genres": [
          "Comedy",
          "Drama"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1234572",
        "rating": 6.8,
        "genres": [
          "Комедия",
          "Драма"
        ],
        "description": "Один вечер, который перевернет жизни нескольких друзей, заставив их пересмотреть свои ценности и отношения."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "saturday-night",
        "rating": 3.2,
        "genres": [
          "Comedy",
          "Drama"
        ]
      }
    ],
    "id": "9966a7b4-7f54-50b1-8e0e-4805c37280b8"
  },
  {
    "title": "Закусочная",
    "originalTitle": "Snack Shack",
    "year": 2024,
    "description": "Два подростка летом 1991 года открывают закусочную у местного бассейна и попадают в различные приключения.",
    "posterUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwmqOgW_oZ5ik5gzjyFxaIWVKa1GrjQ7WlfA&s",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt12345681",
        "rating": 6.7,
        "genres": [
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1234573",
        "rating": 6.9,
        "genres": [
          "Комедия"
        ],
        "description": "Ностальгическая комедия о летних приключениях подростков, пытающихся заработать на собственном маленьком бизнесе."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "snack-shack",
        "rating": 3.4,
        "genres": [
          "Comedy"
        ]
      }
    ],
    "id": "118aaf10-426b-5196-96f9-d871a0ba42d7"
  },
  {
    "title": "Банши Инишерина",
    "originalTitle": "The Banshees of Inisherin",
    "year": 2022,
    "description": "На отдаленном ирландском острове в 1923 году один житель внезапно решает разорвать многолетнюю дружбу, что приводит к неожиданным последствиям.",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/ru/thumb/9/93/The_Banshees_of_Inisherin_%28film%29.jpg/1200px-The_Banshees_of_Inisherin_%28film%29.jpg",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt11813216",
        "rating": 7.8,
        "genres": [
          "Drama",
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1234574",
        "rating": 7.9,
        "genres": [
          "Драма",
          "Комедия"
        ],
        "description": "Трагикомическая история о разрыве дружбы, которая приводит к цепочке неожиданных событий на маленьком ирландском острове."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-banshees-of-inisherin",
        "rating": 4.2,
        "genres": [
          "Drama",
          "Comedy"
        ]
      }
    ],
    "id": "b50c387e-a14b-5a8a-8205-7229a3fb1449"
  },
  {
    "title": "Изображая бога",
    "originalTitle": "Playing God",
    "year": 1997,
    "description": "Блестящего хирурга лишают лицензии за употребление наркотиков — у него под ножом умерла пациентка. Избрав себе в качестве утешителя синтетический заменитель героина, он большую часть времени пребывает в состоянии, позволяющем забыть о прошлом и будущем. При покупке очередной дозы в баре он становится свидетелем бандитской разборки и спасает жизнь одному из раненых, применив свой талант хирурга. Глава одной из группировок предлагает доктору практиковать нелегально. 10000 за операцию — а пациентов хватает — оказываются веским аргументом, да и у самого хирурга руки тоскуют по скальпелю. Он соглашается…",
    "posterUrl": "https://a.ltrbxd.com/resized/film-poster/4/4/4/1/4/44414-playing-god-0-1000-0-1500-crop.jpg?v=fdaff76162",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0119878",
        "rating": 5.5,
        "genres": [
          "Crime",
          "Drama",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40810",
        "rating": 6.2,
        "genres": [
          "триллер",
          "драма",
          "криминал"
        ],
        "description": "Блестящего хирурга лишают лицензии за употребление наркотиков — у него под ножом умерла пациентка. Избрав себе в качестве утешителя синтетический заменитель героина, он большую часть времени пребывает в состоянии, позволяющем забыть о прошлом и будущем. При покупке очередной дозы в баре он становится свидетелем бандитской разборки и спасает жизнь одному из раненых, применив свой талант хирурга. Глава одной из группировок предлагает доктору практиковать нелегально. 10000 за операцию — а пациентов хватает — оказываются веским аргументом, да и у самого хирурга руки тоскуют по скальпелю. Он соглашается…"
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "playing-god-1997",
        "rating": 2.7
      }
    ],
    "id": "d9e4af52-94d7-5cda-9a8d-d4dbde0ab03b"
  },
  {
    "title": "Фирма",
    "originalTitle": "The Firm",
    "year": 1993,
    "description": "Выпускника юрфака Гарварда приглашают работать на отличных условиях в небольшую юридическую фирму. Молодой фирмач мечтает о высотах карьеры, однако вскоре обнаруживает, что его фирма обслуживает влиятельные мафиозные кланы Чикаго. Отказаться от сотрудничества с ними - значит подписать себе смертельный приговор. С другой стороны, за ним начинает следить ФБР.",
    "posterUrl": "https://a.ltrbxd.com/resized/sm/upload/0e/jq/39/82/2kp8H2wQEPnJstXmWwdTPJuACSo-0-1000-0-1500-crop.jpg?v=4f3a56e77e",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0106918",
        "rating": 6.8,
        "genres": [
          "Drama",
          "Mystery",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "46438",
        "rating": 7.5,
        "genres": [
          "триллер",
          "драма",
          "криминал"
        ],
        "description": "Выпускника юрфака Гарварда приглашают работать на отличных условиях в небольшую юридическую фирму. Молодой фирмач мечтает о высотах карьеры, однако вскоре обнаруживает, что его фирма обслуживает влиятельные мафиозные кланы Чикаго. Отказаться от сотрудничества с ними - значит подписать себе смертельный приговор. С другой стороны, за ним начинает следить ФБР."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-firm-1993",
        "rating": 3.4
      }
    ],
    "id": "6149fd18-a9ae-5208-83d5-310a838f4218"
  },
  {
    "title": "Офисное пространство",
    "originalTitle": "Office Space",
    "year": 1999,
    "description": "Питер Гиббонс после неудачного сеанса гипноза становится человеком с поменявшимися жизненными взглядами. Его новая философия - «забей на работу». Если он и показывается теперь в офисе, то только для того, чтобы играть в компьютерные игры, нарушать внутренний распорядок, а также говорить своему боссу, куда тому следует засунуть свои идиотские распоряжения. Но подобные действия, как ни странно, только поднимают его авторитет, зарплату и должность. Используя новые возможности, он разрабатывает схему присвоения чужих денег.",
    "posterUrl": "https://a.ltrbxd.com/resized/film-poster/5/0/9/9/1/50991-office-space-0-1000-0-1500-crop.jpg?v=ecc49b2fbf",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0151804",
        "rating": 7.7,
        "genres": [
          "Comedy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "6791",
        "rating": 7.6,
        "genres": [
          "комедия"
        ],
        "description": "Питер Гиббонс после неудачного сеанса гипноза становится человеком с поменявшимися жизненными взглядами. Его новая философия - «забей на работу». Если он и показывается теперь в офисе, то только для того, чтобы играть в компьютерные игры, нарушать внутренний распорядок, а также говорить своему боссу, куда тому следует засунуть свои идиотские распоряжения. Но подобные действия, как ни странно, только поднимают его авторитет, зарплату и должность. Используя новые возможности, он разрабатывает схему присвоения чужих денег."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "office-space-1999",
        "rating": 3.9
      }
    ],
    "id": "ef20c760-0934-508a-8636-c8092ca25e67"
  },
  {
    "title": "Октябрьское небо",
    "originalTitle": "October Sky",
    "year": 1999,
    "description": "В октябре 1957 года произошло событие эпохального значения. Советский Союз впервые в истории человечества запустил на земную орбиту первый «Спутник». Мир стал другим. Запуск советской ракеты произвел неизгладимое впечатление на мальчика по имени Хомер Хикэм из небольшого шахтерского городка Колвуд в Западной Вирджинии. Всерьез «заболевший» космосом, Хомер решает построить собственную ракету. В этом ему начинают помогать трое друзей и школьная учительница. Однако отец Хомера, шахтер - работяга, видящий сына только в роли продолжателя своего нелегкого дела, категорически противится стремлениям своего ребенка. Но, несмотря ни на что, мальчик сделает все возможное и невозможное, чтобы его мечта стала явью...",
    "posterUrl": "https://a.ltrbxd.com/resized/film-poster/4/3/8/6/8/43868-october-sky-0-1000-0-1500-crop.jpg?v=7d94f13221",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0132477",
        "rating": 7.8,
        "genres": [
          "Biography",
          "Drama",
          "Family"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "6790",
        "rating": 8,
        "genres": [
          "драма",
          "биография"
        ],
        "description": "В октябре 1957 года произошло событие эпохального значения. Советский Союз впервые в истории человечества запустил на земную орбиту первый «Спутник». Мир стал другим. Запуск советской ракеты произвел неизгладимое впечатление на мальчика по имени Хомер Хикэм из небольшого шахтерского городка Колвуд в Западной Вирджинии. Всерьез «заболевший» космосом, Хомер решает построить собственную ракету. В этом ему начинают помогать трое друзей и школьная учительница. Однако отец Хомера, шахтер - работяга, видящий сына только в роли продолжателя своего нелегкого дела, категорически противится стремлениям своего ребенка. Но, несмотря ни на что, мальчик сделает все возможное и невозможное, чтобы его мечта стала явью..."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "october-sky-1999",
        "rating": 4
      }
    ],
    "id": "53f656d0-bf3f-5f71-9bbd-911df4144e55"
  },
  {
    "title": "Красота по-американски",
    "originalTitle": "American Beauty",
    "year": 1999,
    "description": "Лестер Бернэм переживает кризис среднего возраста. Его не уважают и не ценят на работе, а от счастливой семьи осталась лишь видимость. У жены Кэролайн страстный роман с коллегой по работе, а угрюмая дочь-подросток Джейн увлечена соседским парнем, побывавшим в психиатрической больнице. Терзаемый душевными муками Лестер впадает в депрессию. Но неожиданно для себя влюбляется в одноклассницу дочери Анджелу, и эта страсть дает Лестеру мощный жизненный импульс. Он ощущает прилив сил и желаний и готов снова радоваться красоте.",
    "posterUrl": "https://a.ltrbxd.com/resized/film-poster/2/7/0/3/2703-american-beauty-0-1000-0-1500-crop.jpg?v=30329dd752",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0169547",
        "rating": 8.3,
        "genres": [
          "Drama"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "679",
        "rating": 8.3,
        "genres": [
          "драма"
        ],
        "description": "Лестер Бернэм переживает кризис среднего возраста. Его не уважают и не ценят на работе, а от счастливой семьи осталась лишь видимость. У жены Кэролайн страстный роман с коллегой по работе, а угрюмая дочь-подросток Джейн увлечена соседским парнем, побывавшим в психиатрической больнице. Терзаемый душевными муками Лестер впадает в депрессию. Но неожиданно для себя влюбляется в одноклассницу дочери Анджелу, и эта страсть дает Лестеру мощный жизненный импульс. Он ощущает прилив сил и желаний и готов снова радоваться красоте."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "american-beauty-1999",
        "rating": 4.1
      }
    ],
    "id": "eaf461ff-cbda-5500-8faa-80ab30534bcc"
  },
  {
    "title": "Жизнь Чака",
    "originalTitle": "The Life of Chuck",
    "year": 2024,
    "description": "В жизни Чака происходит нечто странное: мир вокруг постепенно рушится, а повсюду появляются загадочные послания со словами благодарности ему. Кто же такой Чак и почему он оказывается связан с судьбой целого мира? Оказывается, за внешней простотой его бытия скрываются глубокие переживания, радость, боль и удивительные открытия, которые делают эту жизнь по-настоящему невероятной.",
    "posterUrl": "https://a.ltrbxd.com/resized/film-poster/7/5/7/6/1/2/757612-the-life-of-chuck-0-1000-0-1500-crop.jpg?v=7ac670c0be",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt19611750",
        "rating": 7.4,
        "genres": [
          "Drama",
          "Fantasy"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1425278",
        "rating": 7.7,
        "genres": [
          "драма",
          "фэнтези"
        ],
        "description": "В жизни Чака происходит нечто странное: мир вокруг постепенно рушится, а повсюду появляются загадочные послания со словами благодарности ему. Кто же такой Чак и почему он оказывается связан с судьбой целого мира? Оказывается, за внешней простотой его бытия скрываются глубокие переживания, радость, боль и удивительные открытия, которые делают эту жизнь по-настоящему невероятной."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-life-of-chuck-2024",
        "rating": 3.7
      }
    ],
    "id": "e3796a64-c30a-5024-be37-d1ddd08b66b8"
  },
  {
    "title": "Смертельный выстрел",
    "originalTitle": "Dead Bang",
    "year": 1989,
    "description": "Опытный лос-анджелесский полицейский Джерри Бек расследует убийство офицера полиции и выходит на след злодейского заговора банды белых расистов.",
    "posterUrl": "https://a.ltrbxd.com/resized/film-poster/4/9/0/7/2/49072-dead-bang-0-1000-0-1500-crop.jpg?v=6575d9050d",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0159365",
        "rating": 7.4,
        "genres": [
          "Drama",
          "War"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40811",
        "rating": 7.6,
        "genres": [
          "драма",
          "военный"
        ],
        "description": "Опытный лос-анджелесский полицейский Джерри Бек расследует убийство офицера полиции и выходит на след злодейского заговора банды белых расистов."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "shot-through-the-heart-1998",
        "rating": 3.6
      }
    ],
    "id": "b24fc40f-103a-5fa3-861e-57870393ba75"
  },
  {
    "title": "Игра с огнём",
    "originalTitle": "The Hot Spot",
    "year": 1990,
    "description": "Загадочный незнакомец устраивается на работу в автосалон и попадает в водоворот страстей и преступлений.",
    "posterUrl": "https://a.ltrbxd.com/resized/film-poster/4/2/7/5/6/42756-the-hot-spot-0-1000-0-1500-crop.jpg?v=1d217f8778",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.IMDB,
        "id": "tt0099797",
        "rating": 6.4,
        "genres": [
          "Crime",
          "Drama",
          "Thriller"
        ]
      },
      {
        "type": AggregatorType.Kinopoisk,
        "id": "40812",
        "rating": 6.5,
        "genres": [
          "триллер",
          "драма",
          "криминал"
        ],
        "description": "Откуда приехал Гарри Мэдокс в этот захолустный техасский городишко, чем занимался прежде — неизвестно. Но совершенно понятно, что он человек случайный и долго тут не задержится. Единственная его проблема — как убить время. Разве что пойти в местный бар, известный как «Горячая точка», да напиться там до посинения. Или откликнуться на зазывный женский взгляд, забыв о том, что это жена твоего начальника. Впрочем, есть еще один вариант: ограбить местный банк."
      },
      {
        "type": AggregatorType.Letterboxd,
        "id": "the-hot-spot-1990",
        "rating": 3.2
      }
    ],
    "id": "6a98bb70-448f-5873-a9cb-d9c81c9a8b78"
  },
  {
    "id": "f7efef03-87ea-540c-9170-c38d255ce1e3",
    "title": "Быть Джоном Малковичем",
    "originalTitle": "Being John Malkovich",
    "year": 1999,
    "description": "Кукольник-неудачник по имени Шварц устраивается на работу в странную и невероятно тесную контору. В своем кабинете новоиспеченный клерк Крэйг обнаруживает крошечную потайную дверцу. Удивлению не было границ, когда он обнаружил, что за дверцей скрыт ход... в мозг голливудской звезды Джона Малковича! И тогда предприимчивый кукловод решает организовать доходное предприятие по организации экскурсий в голову звезды для всех желающих.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/20d85f7c-e113-4a80-8e4c-a0d0912025b7/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "462",
        "rating": 7.251,
        "genres": [
          "фантастика",
          "комедия",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "c51c6ca0-1341-585a-9eea-26d2a969a25a",
    "title": "Пик Данте",
    "originalTitle": "Dante's Peak",
    "year": 1997,
    "description": "Ученый-вулканолог Гарри Далтон, потерявший жену во время извержения вулкана, отправляется на Пик Данте, в маленький городок, расположенный на северо-западном побережье, для того, чтобы заняться там рутинной работой - исследованием сейсмической ситуации.\n\nУченый немедленно обнаруживает тревожные признаки надвигающейся катастрофы, грозящей обернуться концом света. Правительство не обращает внимания на его грозные предупреждения, и лишь мэр городка Пик Данте Рэчел Уэндо, с которой у него завязался роман, осознает весь ужас положения и спешит к нему на помощь.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1777765/c84598d1-38e7-4a94-99c7-9b7b2638db64/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "8177",
        "rating": 6.861,
        "genres": [
          "боевик",
          "триллер",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "cfc94c4a-fb08-505b-b335-d42677b6841b",
    "title": "Крепкий орешек",
    "originalTitle": "Die Hard",
    "year": 1988,
    "description": "В суперсовременном небоскребе Лос-Анджелеса полицейский Джон Макклейн ведет смертельную схватку с бандой политических террористов, взявших в заложники два десятка человек, в число которых попадает и его жена. Началось все с того, что парень приехал в город к жене, оказался на рождественском приеме, а кончилось настоящей войной...",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/f55f782b-2dcd-4e4c-be87-0cc13333f857/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "471",
        "rating": 8.045,
        "genres": [
          "боевик",
          "триллер",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "27c62cf8-21f1-52fe-927e-21800c091573",
    "title": "Донни Браско",
    "originalTitle": "Donnie Brasco",
    "year": 1997,
    "description": "Нью-Йорк, 1978 год. Агент ФБР Джо Пистоне получает новое задание: внедриться в одну из преступных группировок Бруклина с целью получения полноценной информации о деятельности гангстерских банд. Он должен забыть свое настоящее имя, порвать со всеми друзьями и родными, так как теперь он — Донни Браско.\nЕго лучшим другом становится стареющий мафиози, нуждающийся в молодом напарнике. Он верит в Донни и поручает ему самые ответственные дела. Чувствуя свою безнаказанность, Донни понимает: как ни затянула его новая жизнь, дающая практически неограниченную свободу, вернуться обратно еще не поздно. Нужно лишь сделать решающий шаг и предать того, кто стал для него настоящим другом.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/01245de7-633b-4b90-9775-76c58d674458/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "3984",
        "rating": 7.795,
        "genres": [
          "драма",
          "криминал",
          "биография"
        ]
      }
    ]
  },
  {
    "id": "61e2bc3f-213e-52de-aa66-a70319c456b2",
    "title": "Эд из телевизора",
    "originalTitle": "EDtv",
    "year": 1999,
    "description": "Эд Пекурни - обыкновенный парень, работающий в видеопрокате. Ближайшее будущее в роли скромного служащего не обещает никаких приятных сюрпризов, и он решается на рискованное мероприятие. Понимая, что терять ему нечего, Эд соглашается стать звездой нового телевизионного шоу.\n\nЖизнь Эда будут снимать 24 часа в сутки без перерыва: зрители будут следить за тем, как он работает, ест, спит и ходит в туалет. Никто и не подозревал, что смелая экспериментальная телепередача будет сногсшибательно популярна, а сам Эд станет национальной знаменитостью.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10812607/5a48e369-ab69-4332-b4c7-7d00d3fa752d/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1565",
        "rating": 6.666,
        "genres": [
          "драма",
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "9fa0adaf-8f2d-5b4d-88bf-0a12cbc2612a",
    "title": "Бойцовский клуб",
    "originalTitle": "Fight Club",
    "year": 1999,
    "description": "Сотрудник страховой компании страдает хронической бессонницей и отчаянно пытается вырваться из мучительно скучной жизни. Однажды в очередной командировке он встречает некоего Тайлера Дёрдена — харизматического торговца мылом с извращенной философией. Тайлер уверен, что самосовершенствование — удел слабых, а единственное, ради чего стоит жить, — саморазрушение.\n\nПроходит немного времени, и вот уже новые друзья лупят друг друга почем зря на стоянке перед баром, и очищающий мордобой доставляет им высшее блаженство. Приобщая других мужчин к простым радостям физической жестокости, они основывают тайный Бойцовский клуб, который начинает пользоваться невероятной популярностью.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/16490236/495fb59a-bff1-4626-baba-bb392fede945/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "361",
        "rating": 8.682,
        "genres": [
          "триллер",
          "драма",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "9237ec90-1941-5ffd-b34b-36213796e41a",
    "title": "Корпорация «Бессмертие»",
    "originalTitle": "Freejack",
    "year": 1992,
    "description": "Гонщик Алекс Ферлонг разбивается на трассе на глазах у своей невесты Джулии. Но он не погибает — с помощью технологий будущего его переносят из 1991 в 2009. Оказывается, в будущем разработаны технологии, позволяющие перенести разум человека из старого тела в новое, что фактически дает возможность обрести «бессмертие», при этом личность «человека-донора» стирается. Перемещают донора в будущее за мгновение до смерти.\n\nОказавшемуся в будущем Алексу не успевают стереть личность — он сбегает благодаря удачному стечению обстоятельств - внезапному нападению, устроенному неизвестными, на кортеж перевозивший передвижную лабораторию в которую он попал сразу после своей якобы кончины. Его невеста за это время стала вторым лицом в могущественной фирме, и Ферлонг пытается найти её и обратиться к ней за помощью. Но сначала он встречается со своим старым другом Бредом, который объясняет ему наконец, что к чему и предлагает связаться с Джулией. Но вскоре Алекс понимает, что не может доверять своим старым друзьям из 1991 года. А по пятам за беглецом идет глава службы безопасности — Вэсендек.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/d81b309b-ad54-4539-acf1-b31e16495b9b/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "9502",
        "rating": 6.694,
        "genres": [
          "фантастика",
          "боевик",
          "триллер",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "621a9716-efbb-535f-bbff-bc405ff8d869",
    "title": "Гленгарри Глен Росс (Американцы)",
    "originalTitle": "Glengarry Glen Ross",
    "year": 1992,
    "description": "В прокуренном офисе опытные дельцы день и ночь ведут борьбу за драгоценных клиентов, желающих купить землю. В фирму поступают все новые и новые предложения, но достанется приз только самым лучшим. Конкуренция обостряется. \r\n\r\nНо когда неизвестные преступники проникают в офис и похищают важные документы, ситуация принимает неожиданный оборот. Теперь под подозрением все, ведь у каждого из этих хладнокровных, безжалостных американцев есть повод для воровства...",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1600647/5c241a2f-a987-425a-81ba-19bd13c10136/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4872",
        "rating": 7.39,
        "genres": [
          "драма",
          "криминал",
          "детектив"
        ]
      }
    ]
  },
  {
    "id": "a4dce071-5afb-5539-96d9-38f6810c120e",
    "title": "Святоша",
    "originalTitle": "Holy Man",
    "year": 1998,
    "description": "Некогда популярное телевизионное шоу `Магазин на диване` переживает трудные времена. Зрителям надоела скучная реклама, и рейтинг передачи неуклонно падает. Ее бессменный руководитель Рик Хэйман пытается спасти положение, но безуспешно. Вдобавок к его и без того многочисленным проблемам, у Рика появляется еще одна головная боль в лице нового знакомого по имени Джи.\nЭтот странный человек, облаченный в белые одежды, путешествует по стране и обращается к окружающим со своими забавными проповедями. У него есть несомненный дар убеждать людей, и Рик решает этим воспользоваться. Камера, мотор, Джи в прямом эфире, и... такой веселой рекламы зритель еще не видел!",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1629390/19a7ef5c-ec71-41cd-9689-cac66b845c26/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4673",
        "rating": 6.756,
        "genres": [
          "мелодрама",
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "a737f1b8-d03b-5894-9ade-73c59009f5ed",
    "title": "Счастливый случай",
    "originalTitle": "It Could Happen to You",
    "year": 1994,
    "description": "Самая большая неудача в жизни полицейского Чарли Лэнга — это его жена, которая с утра до вечера может говорить и думать только о деньгах. У него самого их не хватает даже на чаевые очаровательной официантке. В кармане — только лотерейный билет, купленный по совету мудрой супруги.\n\nНе задумываясь, Чарли обещает девушке половину своего выигрыша. И вот четыре миллиона долларов сваливаются ему на голову. Первую половину суммы уже успешно тратит его жена, окончательно поглупевшая от такого счастья. Теперь Чарли богат, но он не забыл, что еще должен заплатить чаевые… в два миллиона долларов.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/f789598f-0aa6-4328-806b-06405ab06a53/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "11037",
        "rating": 7.251,
        "genres": [
          "драма",
          "мелодрама",
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "24abd596-2ceb-5504-b6e3-87b2fc4c7144",
    "title": "Кое-что о Генри",
    "originalTitle": "Regarding Henry",
    "year": 1991,
    "description": "Генри Тернер - преуспевающий, но бессердечный нью-йоркский адвокат, готовый добиваться успеха любой ценой, даже за счет своих жены и дочери.\n\nНо однажды случается несчастье, которое обрывает стремительную карьеру Генри. Он оказывается недееспособным и к тому же полностью теряет все воспоминания о своей прошлой жизни. Необходимо начинать все заново, и Генри постепенно узнает тяжелую и неприятную правду о себе самом...",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1600647/f133e064-4c7b-47c5-a5dc-e77791faf6d6/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "8674",
        "rating": 7.142,
        "genres": [
          "драма",
          "мелодрама"
        ]
      }
    ]
  },
  {
    "id": "97c4673c-87bd-5a86-b377-1c97ee76ea40",
    "title": "Командир эскадрильи",
    "originalTitle": "Wing Commander",
    "year": 1999,
    "description": "Этот фильм - экранизация знаменитой компьютерной игры «Wing Commander». Десант с земного космического корабля сталкивается со смертоносным оружием в безнадежной битве за будущее человечества. Враждебная инопланетная раса килратхов обнаружила координаты Земли и направляется в Солнечную Систему с планами тотального уничтожения.\n\nИ вот настало время для двух молодых отчаянных пилотов космических истребителей прорвать оборону килратхов и спасти свою планету от орд захватчиков, встреченных землянами в глубинах космоса.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1600647/9ae301f2-0b69-4e92-9638-3a50ff289504/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "8393",
        "rating": 5.874,
        "genres": [
          "фантастика",
          "боевик",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "05cd067a-5d68-5187-ba72-ddfaf32018c5",
    "title": "Schoolly D: King of New York",
    "originalTitle": "Schoolly D: King of New York",
    "year": 1990,
    "description": "",
    "posterUrl": "",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4966538",
        "genres": [
          "короткометражка",
          "музыка"
        ]
      }
    ]
  },
  {
    "id": "7038657c-2281-5971-8ed8-3f711af62537",
    "title": "Лестница Иакова",
    "originalTitle": "Jacob's Ladder",
    "year": 1990,
    "description": "Иаков Сингер возвращается в Нью-Йорк после ранения во Вьетнаме. Терзаемый воспоминаниями о сыне и ужасах войны Иаков постепенно теряет контроль над реальностью. Оказывается, что только его друг Луис является единственным человеком, на которого Иаков может рассчитывать. Дело принимает мрачный оборот, когда он узнает, что его бывшие сослуживцы страдают от таких же галлюцинаций.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/ac0965d6-bc64-438c-b8af-53221dcb3a31/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "7355",
        "rating": 7.539,
        "genres": [
          "драма",
          "ужасы",
          "детектив"
        ]
      }
    ]
  },
  {
    "id": "bd4f1ec4-bca5-5085-9408-e9250f5b9d9f",
    "title": "Миссия: невыполнима",
    "originalTitle": "Mission: Impossible",
    "year": 1996,
    "description": "Агент ЦРУ Итан Хант оказался в положении подозреваемого в предательстве «крота», из-за которого погибли несколько членов его команды, включая руководителя группы Джима Фелпса. В живых осталась еще только коллега Ханта - жена Фелпса агент Клэр. Чтобы снять с себя обвинения в предательстве, Ханту надо найти настоящего «крота».",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1898899/00dcde46-cd82-495a-9df5-cc828422ff34/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "3961",
        "rating": 7.463,
        "genres": [
          "боевик",
          "триллер",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "0b63c9c9-a498-5e1a-ade3-e0ff81ece09d",
    "title": "Несколько хороших парней",
    "originalTitle": "A Few Good Men",
    "year": 1992,
    "description": "Два морпеха предстают перед судом за незаконную расправу над своим товарищем. Участь защищать их выпадает молодому самоуверенному потомственному адвокату, который явно предпочитает бейсбол жестким играм закона. Однако дело оказывается не таким простым, как ему казалось.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1946459/e07960ca-2712-474e-b2bc-bc790e9d5b57/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1588",
        "rating": 7.838,
        "genres": [
          "триллер",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "3a03327a-2359-5848-93f7-d0b328cc897b",
    "title": "Нью-Джек-Сити",
    "originalTitle": "New Jack City",
    "year": 1991,
    "description": "Нино Браун удачлив в делах и в жизни. Он молод, богат, красив и подает большие надежды. Однако, настоящее его занятие - это торговля наркотиками, здесь его «золотое дно» во всех смыслах.\n\nНино влиятелен и жесток в своем деле, он считает себя неуязвимым. Тем более, что мало кто противостоит ему, разве только всего лишь какие-то заурядные парни, полицейские... Гангстерский босс недооценил своих врагов...",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1600647/413fd875-7c1c-4583-bf10-fdfe96f8b9ad/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "21459",
        "rating": 6.507,
        "genres": [
          "боевик",
          "триллер",
          "драма",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "2c04a55b-5451-570b-a393-a90dd6c4698a",
    "title": "Норт",
    "originalTitle": "North",
    "year": 1994,
    "description": "У Норта было все: игрушки, друзья-приятели, школа, в которой он весьма преуспевал по всем предметам; бейсбол, который Норт очень любил. Чего же ему не хватало? Родителей. То есть папа и мама у Норта тоже были, только мальчику казалось, что настоящие родители его совершенно не ценят.\nИ поэтому однажды Норт отправляется в путешествие, чтобы найти себе новых, приемных родителей. Техас, Гавайи, Аляска, Китай, африканские джунгли, Париж, пригород Нью-Йорка... Где же они, самые лучшие на свете мама и папа?",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1629390/34ba24d3-f791-4701-b93b-00dc77dfde11/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1587",
        "rating": 6.278,
        "genres": [
          "фэнтези",
          "драма",
          "комедия",
          "приключения",
          "семейный"
        ]
      }
    ]
  },
  {
    "id": "481317ae-2379-597b-992d-13c443a30467",
    "title": "Хищник",
    "originalTitle": "Predator",
    "year": 1987,
    "description": "Американский вертолет был сбит партизанами в Южной Америке, оставшийся в живых экипаж попал в плен. ЦРУ бросает лучшие силы для освобождения американских граждан — элитная группа спецназа во главе с Датчем отправляется в южноамериканские джунгли. Но там немало повидавшим бойцам предстоит встретиться с невероятным ужасом.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4486362/dd3bf825-a248-49be-8e62-ccc2afbe44db/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "6303",
        "rating": 7.899,
        "genres": [
          "ужасы",
          "боевик",
          "фантастика"
        ]
      }
    ]
  },
  {
    "id": "81e59383-ea7e-52d9-9475-f31a4d6f0286",
    "title": "Прибавьте громкость",
    "originalTitle": "Pump Up the Volume",
    "year": 1990,
    "description": "История о студенте колледжа, который открывает свою собственную пиратскую радиостанцию, чтобы помогать друзьям коротать ночи под недозволенную музыку и слушать советы по волнующим их вопросам.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1777765/a701cfdc-f060-402e-87cf-47aa346e4efc/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5190",
        "rating": 7.672,
        "genres": [
          "драма",
          "комедия",
          "музыка"
        ]
      }
    ]
  },
  {
    "id": "566fe5e2-42cb-5873-a119-805ffa2d3bd5",
    "title": "Дилер",
    "originalTitle": "Pusher",
    "year": 1996,
    "description": "У пушера Франка крупные неприятности. Он должен 50 тысяч поставщикам-югославам, а вдобавок к этому во время продажи героина приезжим шведам налетела полиция, и весь взятый в долг товар пришлось выбросить в пруд. Друг Тонни, с которым он вместе работал, во всем признался полиции. Но товар выброшен, улик нет, и Франка выпустили. Теперь его долг поставщику Мило — 180 тысяч.\n\n",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/f2397e45-95bd-4f4b-8354-624c0f31ed0c/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "17115",
        "rating": 7.027,
        "genres": [
          "триллер",
          "криминал",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "67d4aec5-a84b-598d-99bf-770d9211ea52",
    "title": "Спасти рядового Райана",
    "originalTitle": "Saving Private Ryan",
    "year": 1998,
    "description": "Вторая мировая. Капитан Джон Миллер получает тяжелое задание. Вместе с отрядом из восьми человек он должен отправиться в тыл врага на поиски рядового Джеймса Райана, три родных брата которого почти одновременно погибли на полях сражений.\n\nКомандование приняло решение демобилизовать Райана и отправить его на родину к безутешной матери. Но чтобы найти и спасти солдата, крошечному отряду придется пройти через все круги ада.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10703859/6bf087f7-a3eb-429f-8844-ace4db6be417/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "371",
        "rating": 8.189,
        "genres": [
          "военный",
          "боевик",
          "история"
        ]
      }
    ]
  },
  {
    "id": "7baf0fdb-8d3b-5669-b26b-61d9c5c8b51c",
    "title": "Список Шиндлера",
    "originalTitle": "Schindler's List",
    "year": 1993,
    "description": "Оскар Шиндлер, член национал-социалистической немецкой рабочей партии и преуспевающий промышленник, во время Второй мировой войны спасает евреев от ужасной смерти в концлагерях.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/1e1ac6d9-c658-4f5f-937e-d080bca0d893/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "329",
        "rating": 8.852,
        "genres": [
          "биография",
          "история",
          "драма",
          "военный"
        ]
      }
    ]
  },
  {
    "id": "924af859-c4d6-5c4c-b50d-5111e1995f21",
    "title": "Школьные узы",
    "originalTitle": "School Ties",
    "year": 1992,
    "description": "1955 год. Дэвид Грин, 17-летний квотербек из рабочей еврейской семьи, благодаря своему спортивному таланту поступает в престижную подготовительную школу в Новой Англии. Дэвид часто сталкивался с предрассудками из-за своего происхождения, поэтому, заметив, что и в новой школе к евреям относятся предвзято, он решает утаить свои корни.\nПарень вскоре заслуживает уважение сверстников и становится звездой футбольной команды школы, однако когда другим ученикам становится известно о еврейских корнях Дэвида, недавние друзья ополчаются против него.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1900788/fd5218dc-6c8f-46d3-91de-4b8b2e103ff1/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4842",
        "rating": 7.191,
        "genres": [
          "драма"
        ]
      }
    ]
  },
  {
    "id": "61aebf10-b6fa-52bc-82d9-21f2fbe4a16e",
    "title": "Схватка",
    "originalTitle": "Heat",
    "year": 1995,
    "description": "Нил МакКоли - один из лучших преступников Лос-Анджелеса. Ему противостоит лучший детектив Винсент Ханна. Две сильнейшие команды сходятся друг против друга в смертельной схватке.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4774061/9c1474d4-f356-456e-a006-1318328691e7/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "571",
        "rating": 8.066,
        "genres": [
          "боевик",
          "драма",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "f64ce26e-8dc1-53c8-94a1-5dc975b07fde",
    "title": "Лысый тигр, толстый дракон",
    "originalTitle": "Sau foo fei lung",
    "year": 1990,
    "description": "Два друга-крепыша полицейских по прозвищу «Лысый Тигр» и «Толстый Дракон» вступили в непримиримую борьбу с наркомафией и ее боссом «Грязным Гарри». Драки, головокружительные трюки, погони, перестрелки… Им все нипочем, мафия не уйдет от возмездия, когда рядом кулак верного друга.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1773646/11bac11e-4e34-43b0-9177-a1d8136165e6/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "37146",
        "rating": 7.146,
        "genres": [
          "боевик",
          "комедия",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "aa690401-e25f-5461-b54e-137da0943904",
    "title": "Панк из Солт-Лейк-Сити",
    "originalTitle": "SLC Punk!",
    "year": 1998,
    "description": "Если вы выросли в Америке, то бунтарство против всего мира у вас в крови. А если вы к тому же Стиво, и живете в эру Рейгана в Солт-Лейк-Сити, то… бунтарство в вас проявится чуть-чуть сильнее. Мир – его враг, анархия – его религия. Вы отправляетесь в захватывающее путешествие по его жизни, и по дороге вы встречаете панков, позеров, модов, фриков, наркоманов и других личностей. Отец Стиво, бывший хиппи, считает, что его жизнь проходит впустую и убеждает сына поступить в Юридическую школу Гарварда, которую он сам окончил. Но у Стиво, под, казалось бы, непробиваемой броней из ирокеза, сережек и кожи, скрывается много мыслей. Встает вопрос: как сохранить свою индивидуальность и жить в обществе?",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1900788/39f53c02-187a-496f-bef9-9f9487349877/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "2014",
        "rating": 7.755,
        "genres": [
          "драма",
          "мелодрама",
          "комедия",
          "музыка"
        ]
      }
    ]
  },
  {
    "id": "d9cf808e-3824-5a8e-be07-24dd984d38ad",
    "title": "Спящие",
    "originalTitle": "Sleepers",
    "year": 1996,
    "description": "В 1960-е район «Адская кухня» в Нью-Йорке был местом, где правили священники и мафиози. Здесь росли четыре друга, беззаботное детство которых прервалось страшной бедой, толкнувшей их во взрослый мир насилия и подлости.\nПрошло полтора десятилетия, но ужасные воспоминания о прошлом все еще живы. Теперь уроки, усвоенные в «Адской кухне», помогут им свести счеты с судьбой, которая обошлась с ними столь сурово.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4774061/d865a1eb-ba4b-45ec-9a11-afaddaa6691c/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4515",
        "rating": 7.851,
        "genres": [
          "драма",
          "криминал",
          "триллер"
        ]
      }
    ]
  },
  {
    "id": "8b06567f-a39a-5bfb-a89b-910cab592a11",
    "title": "Lego Star Wars the Clone Wars 2: The Seige",
    "originalTitle": "Lego Star Wars the Clone Wars 2: The Seige",
    "year": 2021,
    "description": "",
    "posterUrl": "",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4679082",
        "genres": [
          "короткометражка",
          "боевик"
        ]
      }
    ]
  },
  {
    "id": "e2dd2368-c813-5d61-9467-3dc30eb00aa1",
    "title": "Звёздные войны: Эпизод 1 – Скрытая угроза",
    "originalTitle": "Star Wars: Episode I - The Phantom Menace",
    "year": 1999,
    "description": "Мирная и процветающая планета Набу. Торговая федерация, не желая платить налоги, вступает в прямой конфликт с королевой Амидалой, правящей на планете, что приводит к войне. На стороне королевы и республики в ней участвуют два рыцаря-джедая: учитель и ученик, Квай-Гон-Джин и Оби-Ван Кеноби...",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/637fa8eb-1ac5-40ee-9c37-0ba1c794d170/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "6695",
        "rating": 7.924,
        "genres": [
          "фантастика",
          "фэнтези",
          "боевик",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "38389ec8-2c53-5ae8-93ff-6efa34d26a4d",
    "title": "Звёздные войны: Эпизод 2 – Атака клонов",
    "originalTitle": "Star Wars: Episode II - Attack of the Clones",
    "year": 2002,
    "description": "Действие разворачивается через 10 лет после событий, описанных в первом эпизоде знаменитой саги. Республика все глубже погружается в пучину противоречий и хаоса. Движение сепаратистов, представленное сотнями планет и могущественным альянсом корпораций, грозит стать новой угрозой для Галактики, с которой не смогут справиться даже джедаи.\n\nНазревающий конфликт, заранее спланированный могущественными, но пока еще не разоблаченными силами, ведет к началу Клонических войн и к закату республики. Чтобы противостоять угрозе вселенских масштабов, Верховный канцлер Палпатин добивается консолидации власти в республике в своих руках и отдает приказ о создании республиканской армии для поддержки малочисленной группы джедаев в их борьбе с превосходящим противником.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/1216c8d2-9c47-49e9-b5c2-e8d5f01ca0ac/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "844",
        "rating": 7.983,
        "genres": [
          "фантастика",
          "боевик",
          "фэнтези",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "f1071537-951d-53e9-883a-0d77743f4eea",
    "title": "Звёздные войны: Эпизод 3 – Месть ситхов",
    "originalTitle": "Star Wars: Episode III - Revenge of the Sith",
    "year": 2005,
    "description": "Идёт третий год Войн клонов. Галактическая Республика, некогда бывшая спокойным и гармоничным государством, превратилась в поле битвы между армиями клонов, возглавляемых канцлером Палпатином, и армадами дроидов, которых ведёт граф Дуку, тёмный лорд ситхов. Республика медленно погружается во тьму. Лишь рыцари-джедаи, защитники мира и справедливости, могут противостоять злу, которое вскоре поглотит галактику. Но настоящая битва идёт в душе у молодого рыцаря-джедая Энакина, который разрывается между долгом джедая и любовью к своей жене, сенатору Падме Амидале. И от того, какое чувство в нём победит, зависит будущее всего мира.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4486454/2720c811-4065-43cf-9fc5-bd18ee3dbbf0/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5619",
        "rating": 8.133,
        "genres": [
          "фантастика",
          "боевик",
          "фэнтези",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "681ecc6e-d6ab-5cc4-aeb4-ded3d88fa004",
    "title": "Звёздные войны: Эпизод 4 – Новая надежда",
    "originalTitle": "Star Wars",
    "year": 1977,
    "description": "Татуин. Планета-пустыня. Уже постаревший рыцарь Джедай Оби Ван Кеноби спасает молодого Люка Скайуокера, когда тот пытается отыскать пропавшего дроида. С этого момента Люк осознает свое истинное назначение: он один из рыцарей Джедай. В то время как гражданская война охватила галактику, а войска повстанцев ведут бои против сил злого Императора, к Люку и Оби Вану присоединяется отчаянный пилот-наемник Хан Соло, и в сопровождении двух дроидов, R2D2 и C-3PO, этот необычный отряд отправляется на поиски предводителя повстанцев – принцессы Леи. Героям предстоит отчаянная схватка с устрашающим Дартом Вейдером – правой рукой Императора и его секретным оружием – «Звездой Смерти».",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1600647/9bdc6690-de82-4a8c-a114-aa3a353bc1da/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "333",
        "rating": 8.104,
        "genres": [
          "фантастика",
          "боевик",
          "фэнтези",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "2c616015-11a8-52a0-aa24-7a32fd6f3469",
    "title": "Звёздные войны: Эпизод 5 – Империя наносит ответный удар",
    "originalTitle": "Star Wars: Episode V - The Empire Strikes Back",
    "year": 1980,
    "description": "Борьба за Галактику обостряется в пятом эпизоде космической саги. Войска Императора начинают массированную атаку на повстанцев и их союзников.\n\nХан Соло и принцесса Лейя укрываются в Заоблачном Городе, в котором их и захватывает Дарт Вейдер, в то время как Люк Скайуокер находится на таинственной планете джунглей Дагоба.\n\nТам Мастер - джедай Йода обучает молодого рыцаря навыкам обретения Силы. Люк даже не предполагает, как скоро ему придется воспользоваться знаниями старого Мастера: впереди битва с превосходящими силами Императора и смертельный поединок с Дартом Вейдером.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/42f4a53f-b353-4700-bbb7-525837c46630/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "338",
        "rating": 8.137,
        "genres": [
          "фантастика",
          "боевик",
          "фэнтези",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "5fea96d8-9ef1-54fc-834e-d52bae3c7393",
    "title": "Звёздные войны: Эпизод 6 – Возвращение Джедая",
    "originalTitle": "Star Wars: Episode VI - Return of the Jedi",
    "year": 1983,
    "description": "В шестом эпизоде «Звездных войн» Дарт Вейдер создает вторую «Звезду Смерти». Он объединяет все силы зла, чтобы с помощью этого смертоносного оружия нанести последний сокрушительный удар по повстанцам и их союзникам.\n\nЛюк Скайуокер вместе с принцессой Лейей и верными дроидами R2D2 и C-3PO отправляется спасать своего друга Хана Соло, который попал в плен к отвратительному Джаббе Хатту - могущественному повелителю преступников.\n\nПовстанцы высаживаются на планету Эндор, чтобы оттуда вместе с Люком и его отрядом предпринять последнюю атаку на Имперский флот, атаку, от которой зависит судьба Галактики. В этом эпизоде Люк Скайуокер и Дарт Вейдер встречаются в последний раз... ибо из поединка между отцом и сыном живым выйдет только один...",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/1ae91486-01cd-424e-8562-119a73add1e6/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "447",
        "rating": 8.151,
        "genres": [
          "фантастика",
          "боевик",
          "фэнтези",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "dc48155f-e4ea-5109-ad60-e7fb43ecd073",
    "title": "Прибытие",
    "originalTitle": "The Arrival",
    "year": 1996,
    "description": "Однажды радиоастроном Зэйн Замински услышал сигнал из космоса. Однако за совершенное Зэйном «открытие века» его начальник Джордиан увольняет своего сотрудника, из чего Замински делает вывод, что существует грандиозный заговор с целью скрыть установление контакта с внеземной цивилизацией. \r\n\r\nВ поисках доказательств своего предположения Зэйн приезжает в мексиканскую провинцию, где знакомится с Иланой Грин, специалисткой в области прогнозов погоды для всей планеты. Здесь, в Мексике, с риском для жизни Зэйн узнает, что инопланетяне у нас на Земле чувствуют себя хозяевами. \r\n\r\nКонечно, они пока еще не завоевали Землю, но, выбирая, каким путем им идти, чтобы решить проблемы жизни на своей, очевидно, гибнущей планете (путем переговоров с землянами или путем уничтожения нашей цивилизации), пришельцы предпочли второй вариант...",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1777765/de7ff619-bb89-45a3-bbb5-ec141d1a15a2/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "13701",
        "rating": 6.815,
        "genres": [
          "фантастика",
          "триллер",
          "детектив"
        ]
      }
    ]
  },
  {
    "id": "8386be52-a399-5c5a-a4f2-fda9ed9d9244",
    "title": "Кабельщик",
    "originalTitle": "The Cable Guy",
    "year": 1996,
    "description": "Кабельщик Чип Дуглас - парень со странностями. Познакомившись со Стивеном Ковачем, он хочет стать его лучшим другом. Узнав Чипа поближе, Стивен понимает, что эта дружба чревата последствиями, и решает избавиться от нового знакомого. Но это будет совсем непросто.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1600647/0a5d6bc6-f91e-4825-a785-cb52cb3e389f/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "6037",
        "rating": 7.059,
        "genres": [
          "триллер",
          "драма",
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "85741a17-e0f5-5a9a-ac20-d11c6dfcfae3",
    "title": "На грани",
    "originalTitle": "The Edge",
    "year": 1997,
    "description": "Миллиардер Чарльз Морс отправляется со своей молодой женой, супермоделью Микки, на Аляску для фотосъемок. Модный профессиональный фотограф Роберт Грин убедил их, что именно там есть место, которое идеально подходит для съемок. В поисках они улетают намного дальше, чем предполагали.\n\nИх маленький самолет терпит крушение при столкновении с птицами и падает в озеро. Пилот погиб, остальные спаслись... Но как выжить вдали от цивилизации? Чтобы спастись в лесу, полном диких животных, они должны полагаться только друг на друга. До спасения остается недолго... Но Чарльз начинает подозревать свою жену в связи с Робертом.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/6bf5ed8b-04ba-4625-9c11-62c3940ab321/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "3775",
        "rating": 7.855,
        "genres": [
          "боевик",
          "триллер",
          "драма",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "ca689f34-05f9-5a81-af1f-abc3fb9adf97",
    "title": "Скала",
    "originalTitle": "The Rock",
    "year": 1996,
    "description": "Генерал элитных диверсионных спецсил США Френсис Хаммел похищает со своими лучшими подчинёнными ракеты со смертоносным газом. А затем захватывает в заложники туристов в бывшей тюрьме «Алькатрас». Френсис требует от директора ФБР перечислить на его счёт 100 миллионов долларов, иначе он нанесёт ракетный удар по Сан-Франциско.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1629390/25aad7b9-e78d-4f49-94ef-c652435083cf/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "2333",
        "rating": 7.944,
        "genres": [
          "боевик",
          "триллер",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "6b649844-5cc0-512b-a85e-4d5cba1d9511",
    "title": "Бегущий человек",
    "originalTitle": "The Running Man",
    "year": 1987,
    "description": "К 2017 году излюбленным развлечением для жителей Америки становится садистское телешоу «Бегущий человек», в котором заключённые должны пройти суровые испытания и получить свободу, либо умереть на глазах телезрителей от рук преследователей-охотников. Однажды среди участников оказывается полицейский Бен Ричардс, отказавшийся расстрелять безоружную толпу голодных людей. Теперь вместе с собратьями по несчастью ему предстоит принять участие в безумной гонке со смертью.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10893610/8b8bf1ac-4b77-480d-a488-30efb85ee752/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5194",
        "rating": 7.116,
        "genres": [
          "фантастика",
          "боевик",
          "триллер"
        ]
      }
    ]
  },
  {
    "id": "2b5b3979-922f-57ba-bd06-60e98ad0b4d2",
    "title": "Белые люди не умеют прыгать",
    "originalTitle": "White Men Can't Jump",
    "year": 1992,
    "description": "Талантливый баскетболист Билли зарабатывает на жизнь пари на уличных площадках, потому что никто не ожидает, что белый американец может хорошо играть. Все складывается отлично, пока не приходит время расплачиваться с долгами, наделанными еще в университете. Чтобы заработать, Билли объединяется с другим мошенником и звездой уличного баскетбола, темнокожим Сидни.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/66fa929d-6473-4bff-906d-691c778f08b0/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4347",
        "rating": 7.323,
        "genres": [
          "комедия",
          "спорт"
        ]
      }
    ]
  },
  {
    "id": "67fdb9c6-8640-585e-863f-f06a11228cee",
    "title": "Жестокие игры",
    "originalTitle": "Cruel Intentions",
    "year": 1999,
    "description": "Себастьян знает сладкий привкус легких побед. В его руках — чужие тайны и ключи от неприступных спален. Катрин устала от простых интриг и банальных признаний. Тогда современный Казанова и скучающая красавица придумывают себе новое развлечение. В их жестокой игре не хватает только жертвы…",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/0973db05-9d85-4233-8b5c-858bcf1cf763/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "12192",
        "rating": 7.827,
        "genres": [
          "драма",
          "мелодрама"
        ]
      }
    ]
  },
  {
    "id": "319abc58-028a-531b-9a57-18258814608f",
    "title": "Не грози Южному Централу, попивая сок у себя в квартале",
    "originalTitle": "Don't Be a Menace to South Central While Drinking Your Juice in the Hood",
    "year": 1995,
    "description": "Молодой афроамериканец по прозвищу Пепельница переезжает в Южный Централ к своему отцу, где редкий молодой человек доживает до 18. Парень гордится, что они с отцом почти ровесники — он старше папы всего на два года. Гордится он и бабулей, которая в свои-то преклонные годы покуривает и не стесняется крепких словечек. Вскоре Пепельница встречается со своим кузеном по прозвищу Лок Дог. Этот парень — гангстер, в его личном арсенале не только пистолеты и автомат, но и ядерная боеголовка советского производства — для самозащиты, разумеется. Пепельница должен выбрать дальнейший путь в жизни: он может стать «просто хорошим чернокожим» или «опасным чернокожим», примкнув к банде своего кузена.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/d46e60ba-b648-422c-a582-fabbbd90f8dc/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4807",
        "rating": 7.206,
        "genres": [
          "комедия",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "a8255370-d4da-5950-b07f-32dcfc3e0cff",
    "title": "Убрать перископ",
    "originalTitle": "Down Periscope",
    "year": 1996,
    "description": "Вместо долгожданной атомной подводной лодки капитан Том Додж получает в свое распоряжение допотопную дизельную развалину. Судя по внешнему виду, единственное, на что она способна — это последнее и очень быстрое погружение. Однако его это не смущает, ведь он — самый веселый и бесшабашный капитан флота США, настоящий морской волк с татуировкой на интимном месте.\nПод стать ему подобрался и экипаж. Более эксцентричных и нелепых матросов в природе не существует. А когда в качестве эксперимента на лодку назначается женщина-офицер, и без того неспокойные моряки просто сходят с ума.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1946459/e83951d2-4bcc-41e1-8db0-2dc33d671780/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "2514",
        "rating": 7.403,
        "genres": [
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "46b7696f-b090-5ce3-bc15-c19e26ffa4ea",
    "title": "Голый пистолет",
    "originalTitle": "The Naked Gun: From the Files of Police Squad!",
    "year": 1988,
    "description": "После миссии в Бейруте лейтенант полиции Лос-Анджелеса Фрэнк Дребин возвращается на родину. Здесь он узнаёт, что его бросила девушка, а коллега Нордберг получил тяжёлые ранения. Дребин берётся за расследование, постоянно попадая в нелепые ситуации. Он ещё не подозревает, что вскоре окажется в эпицентре заговора.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4716873/0c76cf22-de14-4fb0-aeb5-3d6a4300302d/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4067",
        "rating": 7.368,
        "genres": [
          "комедия",
          "детектив",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "10a226f0-cef9-56ef-9637-71a4a1fd8994",
    "title": "Матрица",
    "originalTitle": "The Matrix",
    "year": 1999,
    "description": "Жизнь Томаса Андерсона разделена на две части: днём он — самый обычный офисный работник, получающий нагоняи от начальства, а ночью превращается в хакера по имени Нео, и нет места в сети, куда он бы не смог проникнуть. Но однажды всё меняется. Томас узнаёт ужасающую правду о реальности.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4774061/cf1970bc-3f08-4e0e-a095-2fb57c3aa7c6/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "301",
        "rating": 8.501,
        "genres": [
          "фантастика",
          "боевик"
        ]
      }
    ]
  },
  {
    "id": "c2cf68dc-2be6-541d-9bdd-63362697198c",
    "title": "Американский пирог",
    "originalTitle": "American Pie",
    "year": 1999,
    "description": "Четверо приятелей-старшеклассников выясняют, что никто из них ещё не имел сексуального опыта, и решают, что с девственностью надо обязательно расстаться до поступления в колледж. На носу выпускной бал, и у друзей осталось совсем мало времени, чтобы выполнить задуманное.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/aabecc3a-346d-4964-8171-e22f97f858ca/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5129",
        "rating": 7.219,
        "genres": [
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "0033156a-76db-507c-ac59-919d1b9d21a3",
    "title": "Голый пистолет",
    "originalTitle": "The Naked Gun: From the Files of Police Squad!",
    "year": 1988,
    "description": "После миссии в Бейруте лейтенант полиции Лос-Анджелеса Фрэнк Дребин возвращается на родину. Здесь он узнаёт, что его бросила девушка, а коллега Нордберг получил тяжёлые ранения. Дребин берётся за расследование, постоянно попадая в нелепые ситуации. Он ещё не подозревает, что вскоре окажется в эпицентре заговора.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4716873/0c76cf22-de14-4fb0-aeb5-3d6a4300302d/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4067",
        "rating": 7.368,
        "genres": [
          "комедия",
          "детектив",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "64b973bd-ccbc-5079-816c-5f41ea165971",
    "title": "Голый пистолет 2 1/2: Запах страха",
    "originalTitle": "The Naked Gun 2½: The Smell of Fear",
    "year": 1991,
    "description": "На торжественном приёме президент США назначает советником по вопросам энергетики известного учёного доктора Майнхаймера, который выступает за использование экологически чистых способов получения энергии. Данная ситуация не устраивает представителей газовой, нефтяной и атомной индустрий, ведь они могут потерять огромные деньги. Влиятельные бизнесмены решают устранить Майнхаймера при помощи бомбы, но он чудом выживает. За расследование взрыва берётся лейтенант полиции Лос-Анджелеса Фрэнк Дребин, попутно пытаясь разобраться в своих чувствах к бросившей его Джейн и продолжая попадать в нелепые ситуации.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10703859/2df86bb4-05fa-46d0-b227-48883e8b717e/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "2388",
        "rating": 7.23,
        "genres": [
          "комедия",
          "детектив",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "a255be29-f9d2-5fe8-8409-c9953075cde8",
    "title": "Голый пистолет 33 1/3: Последний выпад",
    "originalTitle": "Naked Gun 33 1/3: The Final Insult",
    "year": 1994,
    "description": "Лейтенант полиции Лос-Анджелеса Фрэнк Дребин женится на Джейн и уходит на пенсию, пытаясь разобраться с нахлынувшими семейными проблемами. В это же время в тюрьму к отбывающему срок известному взрывнику Рокко приходит представитель арабских террористов и предлагает ему и его матери-подельнице совершить крупный теракт за 5 миллионов долларов. Не в силах справиться с ситуацией, коллеги Фрэнка просят его о помощи, и он решает тряхнуть стариной и взяться за расследование, как обычно попадая в нелепые ситуации.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10768063/04512447-824a-4d9b-ad54-4a13db063edc/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1933",
        "rating": 7.138,
        "genres": [
          "комедия",
          "детектив",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "73c516c0-acaa-5cd8-9f08-08e788bc932b",
    "title": "Младенец на прогулке, или Ползком от гангстеров",
    "originalTitle": "Baby's Day Out",
    "year": 1994,
    "description": "Малыш Бинк путешествует по городу весь день: необычные места, потрясающие виды, но он гуляет совершенно один. Отчаянно разыскиваемый собственными родителями, ставший знаменитым, благодаря прессе, малыш противостоит группе гангстеров, охотящихся за ним ради денег, предложенных его богатыми родителями. Невозмутимый, собранный и абсолютно не сознающий всех разрушений, которые он производит, малыш создаст столько неприятностей бандитам, что никаких денег им не захочется.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/c8c35e9a-6fc5-45c4-8be2-fbe4ead94ec7/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "3912",
        "rating": 7.272,
        "genres": [
          "драма",
          "комедия",
          "криминал",
          "приключения",
          "семейный"
        ]
      }
    ]
  },
  {
    "id": "188f3a7d-61af-5614-bad0-03e84d5446d0",
    "title": "Некуда бежать",
    "originalTitle": "Nowhere to Run",
    "year": 1993,
    "description": "Беглый заключенный Сэм находит кров на уединенной ферме, где живет Клэйди Андерсон — молодая женщина с двумя детьми. С трудом сбежав от полиции, Сэм уже на пути к свободе, но Клэйди угрожает опасность, и Сэм остается, чтобы ей помочь.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1946459/fb8a3de8-dbf2-4a06-b233-622b25f2b6c0/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "9576",
        "rating": 6.735,
        "genres": [
          "боевик",
          "триллер",
          "драма",
          "мелодрама"
        ]
      }
    ]
  },
  {
    "id": "313058c8-d19b-52a7-b67d-3b98288baf1d",
    "title": "Новичок",
    "originalTitle": "The Rookie",
    "year": 1990,
    "description": "Детективу из Лос-Анджелеса, занимающемуся угонами дорогих машин Нику Пуловски после гибели его напарника дают в помощники новичка - Дэвида Аккермана. Дэвид - вполне благополучный юноша из богатой семьи, окончивший университет, в детстве стал невольным виновником гибели брата. Он испытывает страх и угрызения совести. Переплет, в который они с Ником попадают, преследуя главаря банды угонщиков Строма, заставляют его побороть страх...",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1898899/09436888-7127-43a5-8576-51d3859ffac8/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "10844",
        "rating": 6.609,
        "genres": [
          "боевик",
          "триллер",
          "драма",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "26cf431b-0dc0-531b-b5e2-41e41e10d314",
    "title": "Однажды в Америке",
    "originalTitle": "Once Upon a Time in America",
    "year": 1983,
    "description": "В бурные двадцатые годы, когда Америка веселилась под звуки джаза, и каждый бродяга мечтал стать миллионером, в трущобах Нью-Йорка встретились несколько отчаянных парней. Убирая с дороги конкурентов, безжалостно карая предателей и нагло проворачивая хитроумные аферы, они стали королями преступного мира золотой эры «сухого закона». Они поклялись отдать жизнь друг за друга, зная, что самое главное для них — это дружба, долг и справедливость — не утопить в реках крови и бездонном океане денег. Спустя много лет судьба жестоко обошлась с легендарными гангстерами, заставив их исполнить свою клятву. Это случилось однажды в Америке…",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/6d167cdd-8413-4ecc-8452-cee93be46d51/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "469",
        "rating": 8.283,
        "genres": [
          "драма",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "85c04581-5356-53c4-a7f9-eb212ce9f14e",
    "title": "Особь",
    "originalTitle": "Species",
    "year": 1995,
    "description": "В сверхсекретном научном центре получили из космоса формулу ДНК, которая была воспроизведена и скрещена с женской. В результате получилась девочка, которая росла не по дням, а по часам. Напуганные результатами эксперимента ученые решают уничтожить подопытное существо, но оно сбегает. Из девушки существо превращается в женщину с очень сексапильной внешностью, которая жаждет размножаться.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1773646/e82d1ca9-c663-445d-ac0a-7db75b232a75/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4769",
        "rating": 6.037,
        "genres": [
          "ужасы",
          "фантастика",
          "боевик",
          "триллер"
        ]
      }
    ]
  },
  {
    "id": "5a2791d0-86d6-512a-92ca-e2814af38aa5",
    "title": "Призрак и Тьма",
    "originalTitle": "The Ghost and the Darkness",
    "year": 1996,
    "description": "1898 год. Лондон. Молодой строитель полковник Джон Паттерсон получает срочное задание построить мост через реку в африканской провинции Цаво. Всю жизнь мечтавший о путешествии в Африку, Паттерсон, оставив беременную жену, спешит к месту работ. На месте его ожидает целая армия рабочих. \r\n\r\nНесмотря на разницу вероисповеданий, всех их объединяет один общий страх перед объявившимися в этих краях львами-людоедами. В первый же день пребывания Паттерсона на африканской земле лев покалечил одного из индусов. Устроив засаду, Джон застрелил льва к огромной радости всего рабочего люда. Строительство продвигалось успешно до того момента, пока вдруг снова не стали погибать рабочие.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/fd7711cb-5337-41f8-b723-a390a2267260/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5815",
        "rating": 7.606,
        "genres": [
          "триллер",
          "драма",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "a390729e-3dd7-56e8-80eb-6b222474a879",
    "title": "Семь лет в Тибете",
    "originalTitle": "Seven Years in Tibet",
    "year": 1997,
    "description": "Генрих Харрер, офицер Рейха, человек, у которого было все - успех, красота, известность. Но ему было мало земной славы. Оставив дома беременную жену, он отправляется на покорение самого неприступного пика в Гималаях. Этот подвиг должен увековечить его имя.\n\nОднако впереди его ждет не успешное восхождение, а смертельная опасность, вражеский плен, долгие скитания… Наконец он добирается до таинственного тибетского города Лхаса, где ему предстоит провести долгих семь лет, и где молодой Далай Лама делает его своим приближенным. И здесь, в стране, лежащей за границами цивилизации, ему придется пережить события, которые навсегда изменят его жизнь...",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/3139dfcb-07f1-43ad-a0cb-c550a6f77ee9/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5423",
        "rating": 7.795,
        "genres": [
          "драма",
          "приключения",
          "военный",
          "биография",
          "история"
        ]
      }
    ]
  },
  {
    "id": "c917a9cc-c9bb-5aa7-b25c-be340f8597a3",
    "title": "Скорость",
    "originalTitle": "Speed",
    "year": 1994,
    "description": "Террорист устанавливает в рейсовом автобусе радиоуправляемую бомбу, которая взорвётся, если скорость автобуса упадёт ниже 80 км/ч. После того, как автобус выезжает на шоссе и набирает скорость, взрывное устройство активируется, и сам автобус превращается в «скоростную бомбу» с заложниками, не имея возможности остановиться. Сотрудник спецслужб вместе со случайной попутчицей, оказавшейся за рулём автобуса, ищет способ спасти жизни людей.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1629390/8d326a1f-16c4-45f0-b594-c1aabcae7a46/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1968",
        "rating": 7.783,
        "genres": [
          "боевик",
          "триллер",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "fb4bd2bf-fb04-5066-afc7-14c2c69d88b8",
    "title": "Стиратель",
    "originalTitle": "Eraser",
    "year": 1996,
    "description": "Джон Крюгер «стирает» из прошлого и настоящего все следы людей, находящихся под охраной Программы Защиты Свидетелей. Ему надо защищать женщину, которая готова разоблачить сделку по продаже преступникам нового супероружия. Крюгер должен спасти и ее и себя, и начинается марафон не на жизнь, а на смерть, где ему предстоит прыгать с самолета вслед за парашютом, сражаться с аллигаторами, преодолевать суперсовременные системы безопасности и противостоять киллерам с новейшим оружием.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/481248b2-4149-4be7-94dd-6d5ccc129fd8/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "6018",
        "rating": 6.905,
        "genres": [
          "боевик",
          "триллер",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "024deb80-2ac8-511f-be33-2f82bcf00a65",
    "title": "Харли Дэвидсон и ковбой Мальборо",
    "originalTitle": "Harley Davidson and the Marlboro Man",
    "year": 1991,
    "description": "Одинокий рокер, назвавший себя маркой любимого мотоцикла, заезжает в бар, где встречает старого приятеля по кличке Мальборо Мэн. Здесь друзья узнают, что владелец любимого питейного заведения вынужден его продать, и решают раздобыть денег, чтобы спасти бар от разорения.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/d96e5641-5214-4c91-8f36-0c7cceab984c/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "3669",
        "rating": 7.615,
        "genres": [
          "боевик",
          "триллер",
          "драма",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "3bcda3c5-22cf-59a2-b7d0-c33f34d8352c",
    "title": "История рыцаря",
    "originalTitle": "A Knight's Tale",
    "year": 2001,
    "description": "Он не подчинялся ни одному правилу, ибо был создан для того, чтобы их нарушать. После гибели своего господина слуга Уильям решается на отчаянную авантюру. Юноше удается изменить свою родословную и, присвоив себе доспехи и оружие ушедшего хозяина, предстать перед публикой молодым и родовитым рыцарем Ульрихом фон Лихтенштейном.\n\nТеперь в новом качестве ему предстоит доказывать свое благородное происхождение на рыцарских турнирах копьем и мечом. Отвага и решимость сэра Уильяма закалилась в бесчисленных схватках. Но в качестве последнего испытания пылкому сердцу великого самозванца послана страстная любовь, которой под силу выбить из седла самого неустрашимого воина...",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1946459/92fc3675-abe9-4dc2-85e1-86fb7bc8d5cd/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "729",
        "rating": 7.822,
        "genres": [
          "боевик",
          "мелодрама",
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "16d23f2d-68b2-5cc3-8119-64491b9ea8d1",
    "title": "Американский психопат",
    "originalTitle": "American Psycho",
    "year": 2000,
    "description": "Днем он ничем не отличается от окружающих, и в толпе вы не обратите на него внимания. Но ночью этот благовидный гражданин превращается в изощренного убийцу.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/cd539991-3fae-4931-b7d7-1d9e54cbc969/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "588",
        "rating": 7.154,
        "genres": [
          "драма",
          "криминал",
          "триллер"
        ]
      }
    ]
  },
  {
    "id": "42decbe2-402e-5869-a9f8-c6ccd252005f",
    "title": "Апокалипсис",
    "originalTitle": "Apocalypto",
    "year": 2006,
    "description": "1517 год. Полуостров Юкатан. В один день рушится мир индейца по имени Лапа Ягуара. Его деревню захватывает соседнее племя, уничтожая хижины, забирая местных жителей в плен. Его ведут в город, чтобы принести в жертву богам. Перед лицом неминуемой смерти Лапа Ягуара должен побороть свои самые сильные страхи и совершить отчаянный рывок, чтобы спасти то, что ему дорого.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/9784475/0ea65db5-0eb3-4c04-b8c6-22aa6fb6a302/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "160977",
        "rating": 8.079,
        "genres": [
          "боевик",
          "триллер",
          "драма",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "1167af72-73c3-5596-ace3-9a6503b97afd",
    "title": "Астерикс и Обеликс: Миссия Клеопатра",
    "originalTitle": "Astérix & Obélix: Mission Cléopâtre",
    "year": 2002,
    "description": "Царица Египта Клеопатра заключает пари с римским императором Юлием Цезарем о том, что её подданные смогут всего за три месяца построить для него грандиозный дворец. Великой чести руководить строительством удостоен архитектор Нумеробис, которого в случае неудачи бросят на растерзание крокодилам.\n\nПонимая, что в такие краткие сроки ему не уложиться, Нумеробис вызывает на помощь своего старого друга друида Панорамикса с зельем, дарующим сверхъестественную силу. А весёлые и находчивые друзья Астерикс и Обеликс сопровождают старца в Египет, чтобы помешать проискам Цезаря, не желающего проигрывать Клеопатре.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/b9eeb7d8-d216-4221-9ee6-b28be6203ec2/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "595",
        "rating": 7.337,
        "genres": [
          "фэнтези",
          "комедия",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "691acb17-3e8d-5d4d-89f8-5bb96cc989b0",
    "title": "Братья Гримм",
    "originalTitle": "The Brothers Grimm",
    "year": 2005,
    "description": "Давным-давно жили-были два брата-авантюриста Уилл и Якоб Гримм, которые впоследствии стали знаменитыми сказочниками. Но до этого они путешествовали по деревушкам, собирая фольклор и «изгоняя нечисть» за деньги. Слава об «экзорцистах» дошла до наполеоновских властей, которые приказали братьям расследовать серию загадочных исчезновений девушек в лесу на границе Франции и Германии. Тут-то братья и сталкиваются с настоящей ведьмой.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10703959/067500d1-6974-45be-8bbe-49b63c380674/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "13469",
        "rating": 7.006,
        "genres": [
          "фэнтези",
          "боевик",
          "комедия",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "7e74ad44-f5dc-50fe-8e9e-091604893c5a",
    "title": "Одиннадцать друзей Оушена",
    "originalTitle": "Ocean's Eleven",
    "year": 2001,
    "description": "После выхода из тюрьмы вора Дэнни Оушена не проходит и 24 часов, а он уже планирует организовать самое сложное ограбление казино в истории. Он хочет украсть 160 млн американских долларов из трёх самых преуспевающих казино Лас-Вегаса. Все эти казино принадлежат элегантному и в то же время жестокому дельцу Терри Бенедикту, который только и мечтает о том, как встретится с бывшей женой Дэнни Оушена - Тесс.\n\nВсего за одну ночь Дэнни подбирает команду из одиннадцати «специалистов», способных совершить эту дерзкую кражу. В команде Оушена оказываются первоклассный карточный шулер, молодой искусный вор-карманник и гениальный разрушитель. Чтобы совершить этот безумный и сложный грабёж, Оушену придётся рисковать своей жизнью.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/3a8875d0-caa7-4f3b-aa54-721e0868c4ad/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "770",
        "rating": 8.079,
        "genres": [
          "криминал",
          "триллер"
        ]
      }
    ]
  },
  {
    "id": "1d7b4333-74a0-531b-bb35-be6383c78a07",
    "title": "Это – Англия",
    "originalTitle": "This Is England",
    "year": 2006,
    "description": "«Это - Англия» - история летних каникул, тянущихся не одну неделю между семестрами, когда могут происходить события, меняющие жизнь навсегда. На дворе 1983 год, и занятия в школе недавно закончились. 12-летний Шон - одинокий мальчишка, живущий в унылом прибрежном городке, отец которого несколько месяцев назад погиб в Фолклендской войне.\n\nВо время летних каникул Шон находит подходящий образец для подражания, когда компания местных скинхедов-подростков принимает его. Со своими новыми друзьями он открывает мир вечеринок, первой любви и стильной обуви. Здесь Шон встречает Комбо, более старшего, чем все они, скинхеда-расиста, только недавно вышедшего из тюрьмы. Пока группа под началом Комбо проводит время издеваясь над местными представителями этнических меньшинств, приближается обряд посвящения Шона, который будет означать для него прощание с детской чистотой и невинностью и незабываемый жизненный опыт.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/c83d09fe-ef1c-4361-b79f-8c489b83bd4d/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "197450",
        "rating": 7.555,
        "genres": [
          "драма",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "78791f04-87b5-50b0-a8a2-7da1a7677855",
    "title": "Эволюция",
    "originalTitle": "Evolution",
    "year": 2001,
    "description": "Каньон Глен, Аризона, наши дни. Готовясь к экзамену в школе пожарных, Уэйн проводит ночь в пустыне и становится свидетелем падения метеорита. На следующий день учитель биологии доктор Айра Кейн и учитель геологии Гарри Блок пробираются в пещеру, к месту падения. Они берут пробу странной голубой жидкости, вытекшей из метеорита. \nПозднее, изучая жидкость под микроскопом, Айра Кейн с удивлением обнаруживает мириады живых одноклеточных организмов, которые начинают с бешеной скоростью развиваться прямо у него на глазах! Дело пахнет Нобелевской премией за научное открытие, но оборачивается настоящим кошмаром для всего человечества. Эволюция продолжает набирать обороты: на Землю возвращаются динозавры, и появляются ранее невиданные формы жизни...",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4774061/84b65414-94b4-407f-8310-4a090f4f0c58/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5413",
        "rating": 6.984,
        "genres": [
          "фантастика",
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "7e85bedc-9468-53a1-b85e-d1ede3595d27",
    "title": "Хулиганы",
    "originalTitle": "Green Street",
    "year": 2005,
    "description": "Студент факультета журналистики Мэтт Бакнер отчислен из Гарварда за преступление, которого не совершал. Его многообещающая карьера пошла коту под хвост, его будущее туманно. В поисках убежища молодой человек бежит в Лондон к своей замужней сестре Шэннон. Её муж знакомит Мэтта со своим младшим братом Питом. Сдружившись с Питом, Мэтт открывает для себя мир футбола. Здесь он находит новых друзей, новые неприятности и оказывается в компании безумных футбольных фанатов, готовых на алтарь своей страсти бросить любую жертву.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/4535a483-dfa0-4ddf-b619-3aaa7bfe9111/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "77444",
        "rating": 8.015,
        "genres": [
          "драма",
          "криминал",
          "спорт"
        ]
      }
    ]
  },
  {
    "id": "53e90d74-bc33-5824-8c0c-700f5de601fe",
    "title": "Капитан Алатристе",
    "originalTitle": "Alatriste",
    "year": 2006,
    "description": "Испания, XVII век, эпоха правления Филиппа Четвертого. Этим слабым, подверженным чужому влиянию монархом с легкостью манипулирует его развращенный полный интриг двор, где всем заправляет влиятельный граф Ольварес. В этой империи, которая неуклонно движется к закату, разворачиваются приключения Диего Алатристе, гордого солдата на службе Его Величества во Фландрии, а в мирное время — наемника в Мадриде и Севилье.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4716873/962368fd-72a8-4f2f-b39e-1efe70342e16/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "77453",
        "rating": 7.043,
        "genres": [
          "триллер",
          "драма",
          "мелодрама",
          "приключения",
          "военный",
          "история"
        ]
      }
    ]
  },
  {
    "id": "3bb051a2-8f5f-57b3-b58c-c833803a835c",
    "title": "Убить Билла",
    "originalTitle": "Kill Bill: Vol. 1",
    "year": 2003,
    "description": "В беременную наёмную убийцу по кличке Чёрная Мамба во время бракосочетания стреляет человек по имени Билл. Но голова у женщины оказалась крепкой — пролежав четыре года в коме, бывшая невеста приходит в себя. Она горит желанием найти предателей. Теперь только безжалостная месть успокоит сердце Чёрной Мамбы, и она начинает по очереди убивать членов банды Билла, решив оставить главаря напоследок.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/c28ed8ad-54b7-4781-8f42-002d26b39b7f/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "2717",
        "rating": 7.743,
        "genres": [
          "боевик",
          "триллер",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "495e351d-7774-5989-a720-875bd716fcbe",
    "title": "Убить Билла 2",
    "originalTitle": "Kill Bill: Vol. 2",
    "year": 2004,
    "description": "Убив двух человек из банды, Невеста лишь наполовину приблизилась к цели. Теперь на очереди Бад и Элли Драйвер. Еще два опасных шага перед последней схваткой, в которой она должна убить Билла.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1777765/2f8295c3-cc9f-43cf-8dfe-13616c3eaa5e/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "47015",
        "rating": 7.65,
        "genres": [
          "боевик",
          "триллер",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "4aba5cad-9ed5-53c0-80e5-1cc2fca90cd7",
    "title": "Малышка на миллион",
    "originalTitle": "Million Dollar Baby",
    "year": 2004,
    "description": "Тренеру по боксу Фрэнку Данну так и не удалось воспитать чемпиона. Он владеет спортивным залом в Лос-Анджелесе, где всё ещё проводит тренировки. Дочь не отвечает на его письма, а его лучший боец подписал контракт с другим менеджером. Неожиданно в жизни Фрэнка появляется Мэгги Фицжеральд, 31-летняя официантка, мечтающая стать боксером. Фрэнк не желает тренировать женщину, но упорство Мэгги заставляет его передумать. Впереди - их главное сражение, требующее собрать в кулак всю волю и мужество.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/9784475/4c6a018e-1cee-4f83-bd17-25f0dc99f28e/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "81297",
        "rating": 8.172,
        "genres": [
          "драма",
          "спорт"
        ]
      }
    ]
  },
  {
    "id": "d45f8dfa-95e5-548c-9cef-ad5848033356",
    "title": "Оправданная жестокость",
    "originalTitle": "A History of Violence",
    "year": 2005,
    "description": "Двое бандитов путешествуют по американской провинции, оставляя после себя многочисленные трупы. Однажды они оказываются в тихом городке Миллбрук, штат Индиана. В этом городе живёт Том Столл, уважаемый всеми владелец небольшой закусочной, и его семья — жена Иди и двое детей, Джек и Сара. При попытке вооружённого ограбления своей закусочной Том Столл убивает бандитов и становится местным героем, о его подвиге упоённо рассказывает телевидение. На следующий день в Миллбруке появляются загадочные люди, которые почему-то называют Тома именем Джоуи и расспрашивают его о Филадельфии.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4483445/a1789330-34bb-4478-9930-c5c4652b4386/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "78320",
        "rating": 6.915,
        "genres": [
          "боевик",
          "триллер",
          "драма",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "2b1e2bda-eca2-5f78-b96a-9c5f03ad1b4d",
    "title": "Пиджак",
    "originalTitle": "The Jacket",
    "year": 2004,
    "description": "Ветеран войны в Персидском заливе Джек Старкс поправляется после ранения в голову. Он возвращается в родной штат Вермонт, но ранение дает о себе знать приступами амнезии. Когда Старкса обвиняют в убийстве полицейского, его направляют на психиатрическую экспертизу.\n\nДоктор Беккер использует экспериментальные методы лечения, вводя Старксу новейшие препараты. После инъекций Старксу надевают смирительную рубашку и помещают в подвал. В наркотическом опьянении мысли Старкса устремляются в будущее, где он встречает Джеки и узнает, что ему осталось жить четыре дня. Вместе с Джеки он ищет возможность убежать от судьбы.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/6cc009c1-bc0d-4391-8740-8777a772c4b5/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "47382",
        "rating": 7.762,
        "genres": [
          "триллер",
          "фантастика",
          "детектив",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "463347ec-1a10-57db-afba-ca999a52e0fb",
    "title": "Семь жизней",
    "originalTitle": "Seven Pounds",
    "year": 2008,
    "description": "Инженер Бен отправляется в необычное путешествие. В ходе своей поездки он встречает семерых незнакомцев, включая смертельно больную Эмили, которая называет себя девушкой с подбитыми крыльями. Бен неожиданно влюбляется в нее, что сильно усложняет его первоначальный план. Сможет ли он разгадать послание судьбы?",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4774061/4c34cc44-cf15-451d-b878-8efc2c624b58/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "395787",
        "rating": 8.21,
        "genres": [
          "драма",
          "мелодрама"
        ]
      }
    ]
  },
  {
    "id": "dd8ed7fa-8a61-58f5-aeeb-b39cac0d5543",
    "title": "Страсти Христовы",
    "originalTitle": "The Passion of the Christ",
    "year": 2004,
    "description": "Попытка детально воссоздать последние двенадцать часов из жизни Иисуса Христа.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10835644/1b7bc6cf-055e-43e3-b321-359e7a6db0f5/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "3707",
        "rating": 7.997,
        "genres": [
          "драма"
        ]
      }
    ]
  },
  {
    "id": "1d4b96e1-6e88-580d-a0a3-f30d5f702685",
    "title": "SuperПерцы",
    "originalTitle": "Superbad",
    "year": 2007,
    "description": "Два неразлучных старшеклассника перед поступлением в колледж пытаются достать алкоголь для вечеринки, но их планы рушатся, а дружба проходит проверку на прочность",
    "posterUrl": "https://upload.wikimedia.org/wikipedia/ru/c/cf/Superbad.jpg?utm_source=ru.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "261363",
        "genres": [
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "6f2532ea-8fd4-507f-9680-0cac0e52b741",
    "title": "Тарас Бульба",
    "originalTitle": "Taras Bulba",
    "year": 1962,
    "description": "Польский принц Григорий предал казаков, и объявил казацкие чубы вне закона. Полковник казачьих войск Тарас Бульба распустил на время свое войско, но не отказался от своей цели – сделать степи свободными. Двое сыновей у Тараса, Остап и Андрей. Он научил их стрелять и скакать верхом, пить и куролесить по-казацки. \nА грамоте учиться отправил их в Киев, чтобы среди врагов узнали они, как думают и воюют поляки. Прилежно изучал Андрей чужую науку, был во всем достоин своего отца, пока однажды не встретился взором с молодой и прекрасной полячкой. Дочь градоначальника Наталья также милостиво посматривает на Андрея. Но разве могут они быть счастливы, если ее родня не считает казаков за людей, а его народ мечтает лишь о том, чтобы уничтожить поляков?..",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1777765/03abac7f-29f8-4756-bedb-47af5fc229dd/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "11721",
        "rating": 5.654,
        "genres": [
          "драма",
          "мелодрама",
          "приключения",
          "военный",
          "история"
        ]
      }
    ]
  },
  {
    "id": "51822c22-1f8d-5042-9841-051286682fef",
    "title": "Десятидюймовый герой",
    "originalTitle": "Ten Inch Hero",
    "year": 2006,
    "description": "Герои фильма, молодые люди, работают в прибрежной закусочной серфингиста Тракера, любителя стиля 1960-х. Художница Пайпер разыскивает ребенка, которого когда-то отдала на усыновление. Застенчивая и робкая Джен погружена в роман, проходящий заочно, через интернет. А сексуально ненасытная Тиш, не пропускающая мимо красавцев, ищет истинную любовь. И, наконец, Пристли — бойкий парень с панковским ирокезом на голове — держит в себе чувства и серьезные мысли, укрывшись за маской хохмача.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1629390/624dc555-dc06-402c-8316-1980468ddf91/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "259829",
        "rating": 7.863,
        "genres": [
          "драма",
          "мелодрама",
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "c9622fe8-46e4-5f66-9694-62998c8fafd5",
    "title": "Идентификация Борна",
    "originalTitle": "The Bourne Identity",
    "year": 2002,
    "description": "Команда итальянского рыболовецкого судна находит в водах Средиземного моря тело мужчины. У него два пулевых ранения в спине и имплантированный в бедро лазерный микропроектор с номером счёта швейцарского банка. Когда незнакомец приходит в себя, оказывается, что он не помнит, кто он и что с ним случилось, однако он может говорить на нескольких языках и обладает другими необычными способностями.\nДобравшись до банка в Цюрихе, парень обнаруживает в своей ячейке огромную сумму денег, пистолет, парижский адрес и несколько паспортов на разные имена, одно из которых — Джейсон Борн. Пытаясь восстановить своё прошлое, он уговаривает немецкую студентку Мари отвезти его в Париж. Меж тем на след Борна уже вышло ЦРУ.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1629390/14b9e224-6500-4b8b-acd6-4ae219baf17f/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "619",
        "rating": 7.769,
        "genres": [
          "боевик",
          "триллер",
          "детектив"
        ]
      }
    ]
  },
  {
    "id": "d536c187-a1ec-5876-852c-e1fa515697b0",
    "title": "Превосходство Борна",
    "originalTitle": "The Bourne Supremacy",
    "year": 2004,
    "description": "Джейсон Борн хотел лишь одного — исчезнуть и попытаться жить нормальной жизнью с девушкой Мари. Поселившись в Индии, он надеялся, что опасность позади, но высшие чины ЦРУ в попытках замести следы своих грязных дел продолжают охоту на бывшего агента. Когда Джейсон замечает очередного спеца из агентства, он вместе с Мари решает бежать, чтобы разобраться с прошлым раз и навсегда.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1629390/07980b61-9b6d-4c7d-bd35-d77f591bd53d/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "41947",
        "rating": 7.695,
        "genres": [
          "боевик",
          "триллер",
          "детектив"
        ]
      }
    ]
  },
  {
    "id": "7d6ad8ae-13b1-5a55-8194-b815dce89eba",
    "title": "Ультиматум Борна",
    "originalTitle": "The Bourne Ultimatum",
    "year": 2007,
    "description": "Джейсон Борн хотел лишь одного — исчезнуть и попытаться жить нормальной жизнью. Но высшие чины ЦРУ стремятся замести следы своих грязных дел, и охота за Борном продолжается. После побега из России, пытаясь выяснить детали своего прошлого, Джейсон выходит на след британского журналиста, получившего от источника в ЦРУ данные о тайном спецпроекте, который связан непосредственно с ним.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/070dda74-7eee-4e12-b73b-ccc4b4a5e928/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "87672",
        "rating": 7.743,
        "genres": [
          "боевик",
          "триллер",
          "детектив"
        ]
      }
    ]
  },
  {
    "id": "db35746c-cc4b-5d41-8a17-4b4571540810",
    "title": "Властелин колец: Братство кольца",
    "originalTitle": "The Lord of the Rings: The Fellowship of the Ring",
    "year": 2001,
    "description": "Сказания о Средиземье — это хроника Великой войны за Кольцо, длившейся не одну тысячу лет. Тот, кто владел Кольцом, получал неограниченную власть, но был обязан служить злу. \nТихая деревня, где живут хоббиты. Придя на 111-й день рождения к своему старому другу Бильбо Бэггинсу, волшебник Гэндальф начинает вести разговор о кольце, которое Бильбо нашел много лет назад. Это кольцо принадлежало когда-то темному властителю Средиземья Саурону, и оно дает большую власть своему обладателю. Теперь Саурон хочет вернуть себе власть над Средиземьем. Бильбо отдает Кольцо племяннику Фродо, чтобы тот отнёс его к Роковой Горе и уничтожил.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/a2d5bcae-a1a9-442f-8195-f5373a5ba77f/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "328",
        "rating": 8.635,
        "genres": [
          "фэнтези",
          "приключения",
          "драма",
          "боевик"
        ]
      }
    ]
  },
  {
    "id": "bd5af181-8b31-5a24-961c-3d0ce3a1251e",
    "title": "Властелин колец: Две крепости",
    "originalTitle": "The Lord of the Rings: The Two Towers",
    "year": 2002,
    "description": "Братство распалось, но Кольцо Всевластья должно быть уничтожено. Фродо и Сэм вынуждены довериться Голлуму, который взялся провести их к вратам Мордора. Громадная армия Сарумана приближается: члены братства и их союзники готовы принять бой. Битва за Средиземье продолжается.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/772093e4-7f68-49aa-a805-d654693aee26/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "312",
        "rating": 8.63,
        "genres": [
          "фэнтези",
          "приключения",
          "драма",
          "боевик"
        ]
      }
    ]
  },
  {
    "id": "c2c2b6c4-cb06-575f-bc21-71221eb1f18f",
    "title": "Властелин колец: Возвращение короля",
    "originalTitle": "The Lord of the Rings: The Return of the King",
    "year": 2003,
    "description": "Повелитель сил тьмы Саурон направляет свою бесчисленную армию под стены Минас-Тирита, крепости Последней Надежды. Он предвкушает близкую победу, но именно это мешает ему заметить две крохотные фигурки — хоббитов, приближающихся к Роковой Горе, где им предстоит уничтожить Кольцо Всевластья.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4303601/e410c71f-baa1-4fe5-bb29-aedb4662f49b/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "3498",
        "rating": 8.691,
        "genres": [
          "фэнтези",
          "приключения",
          "драма",
          "боевик"
        ]
      }
    ]
  },
  {
    "id": "2630ba37-0cde-526d-83cc-9d63c8045216",
    "title": "The Butterfly Effect: Director's Cut Ending",
    "originalTitle": "The Butterfly Effect: Director's Cut Ending",
    "year": 2004,
    "description": "",
    "posterUrl": "",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5125954",
        "genres": [
          "короткометражка",
          "фантастика",
          "триллер",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "1b49ec48-b96f-50b4-8c39-80d5633783cb",
    "title": "Четыре пера",
    "originalTitle": "The Four Feathers",
    "year": 2002,
    "description": "1884 год. Перед самой отправкой британских войск в Судан молодой офицер Гарри Фэвершем подает в отставку. Его близкие и родные воспринимают этот поступок как проявление трусости, и Гарри, чтобы спасти свою честь, принимает решение тайно отправиться на африканский континент…\n\nУ Гарри было все: отец — генерал, любимая девушка, лейтенантская должность в непобедимой английской армии, верные друзья. В один день он лишился всего, с ним осталось только четыре пера позора…",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10900341/506572c3-f2a6-404e-9843-b23f48c531df/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "673",
        "rating": 7.765,
        "genres": [
          "драма",
          "мелодрама",
          "приключения",
          "военный"
        ]
      }
    ]
  },
  {
    "id": "4dc17053-355e-59b7-8004-c405af3f4028",
    "title": "Taken",
    "originalTitle": "Taken",
    "year": 2008,
    "description": "",
    "posterUrl": "",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "433469",
        "genres": [
          "короткометражка",
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "afee10b3-c516-5ecb-bda7-556a0d41648f",
    "title": "Добровольцы",
    "originalTitle": "Taking Chance",
    "year": 2009,
    "description": "Фильм основан на реальной истории и рассказывает о путешествии на Родину подполковника Майкла Стробла, сопровождающего в маленький городок в штате Вайоминг гроб с телом погибшего в Ираке 19-летнего юноши.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1600647/677587e4-49c9-4504-b260-b983aa1f42e6/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "401436",
        "rating": 7.174,
        "genres": [
          "драма",
          "военный"
        ]
      }
    ]
  },
  {
    "id": "e8d4849c-cfb7-5d53-8c53-935a62f4dfc2",
    "title": "Первый мститель: Противостояние",
    "originalTitle": "Captain America: Civil War",
    "year": 2016,
    "description": "Мстители под руководством Капитана Америки оказываются участниками разрушительного инцидента, имеющего международный масштаб. Эти события заставляют правительство задуматься над тем, чтобы начать регулировать действия всех людей с особыми способностями, введя «Акт о регистрации супергероев», вынуждая их подчиняться ООН.\n\nВидя в этом договоре нарушение гражданских прав и плевок на всё, во что он верит, Стив Роджерс открыто восстаёт против нового режима, ведя за собой группу героев, поддерживающих его мнение. В свою очередь, Тони Старк видит смысл в новом договоре и становится во главе героев, поддерживающих его. Всё это приводит к неизбежному расколу Мстителей и войне между сторонами. Сражаясь друг с другом, Старк и Роджерс не знают о том, что таинственный Барон Земо уже строит свои собственные планы, воспользовавшись расколом величайших героев Земли.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4303601/ff7cfbfe-2ed6-4e54-a249-e33c71cbfda1/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "822708",
        "rating": 7.413,
        "genres": [
          "фантастика",
          "боевик"
        ]
      }
    ]
  },
  {
    "id": "6ee700b5-d243-5215-9d9b-82ece87db264",
    "title": "Муви 43",
    "originalTitle": "Movie 43",
    "year": 2013,
    "description": "Два друга, Келвин и Джей Джей, загружают видео на ViewThisTUBE, но их друг Бакстер подшучивает над ними, накручивая просмотры их видео, и ребята решают отомстить ему, наполнив его компьютер вирусами из интернета. Келвин и Джей Джей придумывают легенду про фильм «Муви 43» — самый страшный фильм в мире. Этот фильм разыскивает ФБР и ЦРУ. Бакстер приходит к Келвину и Джей Джею и начинает искать фильм на запрещённом сайте.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1900788/edb2955b-5e00-4e55-b9bf-2fff00090f7f/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "432725",
        "rating": 5.045,
        "genres": [
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "50d8412e-dbf0-5d7c-acb6-b9aa7d191714",
    "title": "На дороге",
    "originalTitle": "On the Road",
    "year": 2012,
    "description": "После смерти отца начинающий нью-йоркский писатель Сэл Парадайз знакомится с молодым и очаровательным Дином Мориарти, только что вышедшим из тюрьмы и женатым на соблазнительной красотке Мэрилу. Они мгновенно становятся неразлучными друзьями. Стремясь к свободе, Сэл, Дин и Мэрилу порывают с условностями жизни и отправляются в путешествие навстречу миру, людям и самим себе.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1900788/3ed666c1-d1c2-4eb7-88fe-011a8cdb90a3/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4852",
        "rating": 6.443,
        "genres": [
          "драма",
          "мелодрама",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "d3136f26-04d5-5ff5-8a18-004c15ff76e0",
    "title": "Помни меня",
    "originalTitle": "Remember Me",
    "year": 2010,
    "description": "Бунтарь и одиночка Тайлер знакомится с очаровательной девушкой Элли. Они оба пережили горе в прошлом и с трудом находят общий язык со своими отцами. Шутливое свидание стремительно превращается в чудесный роман.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1900788/988016a7-7fbb-4aa0-badb-6f3bee02dc68/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "461782",
        "rating": 7.634,
        "genres": [
          "драма",
          "мелодрама"
        ]
      }
    ]
  },
  {
    "id": "b9838113-a8a2-5616-a09a-e93b859b6727",
    "title": "Гонка",
    "originalTitle": "Rush",
    "year": 2013,
    "description": "1970-е. Два непримиримых соперника в гонках «Формула-1» — обаятельный плейбой-англичанин Джеймс Хант и дисциплинированный перфекционист-австриец Ники Лауда — доводят себя до предела физической и психологической выносливости ради победы. Каждый из них стремится быть первым, а ошибка на трассе может стоить гонщикам жизни.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1898899/2bf5ff35-e2d6-4e3e-8b02-c42526187d4f/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "596125",
        "rating": 8.141,
        "genres": [
          "спорт",
          "драма",
          "биография"
        ]
      }
    ]
  },
  {
    "id": "0205241b-cbc1-510b-9482-c8b0e47c295f",
    "title": "С кем переспать?!!",
    "originalTitle": "The To Do List",
    "year": 2013,
    "description": "Действие комедии происходит в 90-е 20 века в американском пригороде. Выпускница школы пишет свой «список дел», которые надо завершить до перехода в колледж. Все пункты списка непристойны и направлены на обретение сексуального опыта. Но девушка мало понимает, как получить заветный опыт, и попадает в смешные ситуации.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1600647/aaf81ffc-edbc-4b9b-8f2d-b2198d02bf7c/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "571935",
        "rating": 5.128,
        "genres": [
          "мелодрама",
          "комедия"
        ]
      }
    ]
  },
  {
    "id": "94fa9e5c-b20f-5c71-b087-63f3e12cd509",
    "title": "Человек-паук: Возвращение домой",
    "originalTitle": "Spider-Man: Homecoming",
    "year": 2017,
    "description": "После встречи с командой Мстителей Питер Паркер возвращается домой и пытается жить обычной жизнью под опекой тёти Мэй. Но теперь за Питером приглядывает кое-кто ещё. Тони Старк видел Человека-паука в деле и должен стать его наставником. Когда новый злодей Стервятник угрожает уничтожить всё, что дорого Питеру, приходит время показать всем, что такое настоящий супергерой.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/51bf8584-2863-4412-9627-a3dca16c5c4d/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "690593",
        "rating": 7.191,
        "genres": [
          "фантастика",
          "боевик",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "f5d7fa66-7a49-5ad4-9592-74ca1c2b5a40",
    "title": "Кот раввина",
    "originalTitle": "Le chat du rabbin",
    "year": 2011,
    "description": " Кот раввина съедает говорящего попугая, начинает говорить и задаёт хозяевам острые философские вопросы о религии и жизни, заодно пытаясь пройти бар-мицву ради дочери раввина",
    "posterUrl": "",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "464183",
        "genres": [
          "драма"
        ]
      }
    ]
  },
  {
    "id": "a9f94ade-c8ac-5f5b-900c-9ced667b9d50",
    "title": "Расплата",
    "originalTitle": "The Accountant",
    "year": 2016,
    "description": "Кристиан Вольф — аутист и математический гений, который подрабатывает аудитором для самых опасных преступных организаций. Когда им заинтересовывается отдел по борьбе с преступностью Министерства финансов во главе с Рэем Кингом, Кристиан решает найти себе законопослушного клиента и проводит аудит в компании по производству новейшей робототехники, где сотрудница финансового отдела обнаружила «нестыковочку» в миллионы долларов. Но стоит Кристиану взяться за счета и выйти на след, как в деле начинают появляться жертвы.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1773646/df3fb7b4-b8fd-4d99-922f-07012ae435bc/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "662359",
        "rating": 7.434,
        "genres": [
          "боевик",
          "триллер",
          "драма",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "34acc1d8-4e99-57c8-87f7-6dec45b7bc9f",
    "title": "Грязь",
    "originalTitle": "The Dirt",
    "year": 2019,
    "description": "История американской рок-группы Mötley Crüe.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1704946/4b12d747-d8b8-4045-8530-ad00b30f5e2a/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "262909",
        "rating": 7.405,
        "genres": [
          "музыка",
          "биография",
          "комедия",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "f54fb5ab-c326-5072-abde-98fb42e35812",
    "title": "Операция «Колибри»",
    "originalTitle": "The Hummingbird Project",
    "year": 2018,
    "description": "Как заработать миллионы на бирже? Можно долго учиться на трейдера, а можно протянуть кабель через всю страну и получать котировки раньше остальных. Антон и Винсент решают провернуть аферу века, но на их пути встаёт Эва Торрес - роковая женщина и беспринципный злой гений.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1946459/f230bd89-b70c-4640-a6a4-34b694eb7798/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1048853",
        "rating": 6.675,
        "genres": [
          "драма",
          "триллер"
        ]
      }
    ]
  },
  {
    "id": "107bcd5f-f14c-5b8e-af58-215fc414a77c",
    "title": "The Raid",
    "originalTitle": "The Raid",
    "year": 1954,
    "description": "",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1946459/9e246289-6820-49a3-a247-15492c34c81e/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "15119",
        "genres": [
          "боевик",
          "драма",
          "вестерн",
          "военный"
        ]
      }
    ]
  },
  {
    "id": "a23a0920-3a68-56da-a807-5563e7d67cac",
    "title": "Блуждающая Земля",
    "originalTitle": "Liu lang di qiu",
    "year": 2019,
    "description": "В ближайшем будущем становится известно, что Солнце скоро погаснет, и Солнечная система прекратит существование. Тогда человечество запускает масштабный проект под названием «Блуждающая Земля», цель которого — с помощью установленных по всему миру огромных двигателей сдвинуть Землю и полететь искать новое пристанище. В 2075 году, через 17 лет путешествия, земляне приближаются к Юпитеру. Гравитация гигантской планеты меняет траекторию Земли, вызывает глобальные землетрясения и ставит под угрозу весь проект по выживанию человечества.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1900788/8c4dfcb7-6fd9-41af-9d1a-cf21fe95f80c/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1111788",
        "rating": 6.069,
        "genres": [
          "фантастика",
          "боевик",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "bb1769c1-11e4-5958-bc2b-d829cb44f993",
    "title": "Ловушка разума",
    "originalTitle": "The Wave",
    "year": 2019,
    "description": "Юрист крупной страховой компании по имени Фрэнк находит лазейку, как не платить пострадавшему клиенту 4 млн. долларов. Завтра у него большой день — нужно презентовать находку начальству, что, скорее всего, приведёт к повышению. А сегодня, передумав коротать вечер дома со скучной женой, Фрэнк принимает приглашение друга и отправляется на ночную тусовку. Друзья знакомятся с двумя симпатичными девушками, и вот уже один подозрительного вида тип предлагает Фрэнку особое средство. Наш герой делает роковой выбор и тут же приходит в себя в пустой квартире. Вечеринка кончилась, друзья и бумажник пропали, а через 2 часа у Фрэнка назначена важная встреча. Бросившись домой, он замечает, что со временем происходит что-то очень странное.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1898899/1e521977-a5da-44f3-982b-cbaf00ed30b8/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "881455",
        "rating": 6.386,
        "genres": [
          "фантастика",
          "триллер"
        ]
      }
    ]
  },
  {
    "id": "533f36a6-985b-5631-a773-0b17dc6a32aa",
    "title": "Голос улиц",
    "originalTitle": "Straight Outta Compton",
    "year": 2015,
    "description": "1987 год. Пятеро молодых и дерзких парней из пригорода Лос-Анджелеса начинают стремительный путь к славе. Они станут голосом улиц, и весь мир будет у ног бунтарей из N.W.A.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/64682e69-e95c-40d2-b7c2-24b9998ba52d/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "462867",
        "rating": 7.931,
        "genres": [
          "биография",
          "музыка",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "ce61a650-1a05-513f-a9e3-c988ef9280fc",
    "title": "Напролом",
    "originalTitle": "Lockout",
    "year": 2011,
    "description": "Орбитальная станция MS1 – крупнейшая космическая тюрьма, где в анабиозе содержатся тысячи опасных преступников. Ходят слухи, что над погруженными в искусственный сон узниками проводятся противозаконные эксперименты. С расследованием на станцию отправлена комиссия во главе с Эмили Уорнок, дочерью президента США.\n\nНеожиданно ситуация выходит из-под контроля, и вся станция оказывается захвачена уголовниками. Спецагент Сноу, несправедливо обвиненный в государственной измене, получает задание проникнуть в самую неприступную тюрьму во Вселенной и спасти Эмили. Это его единственный шанс вернуть себе доброе имя и получить свободу.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1946459/a27468e1-d06a-48bd-b337-ee6dfea471fb/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "496888",
        "rating": 6.719,
        "genres": [
          "фантастика",
          "боевик",
          "триллер"
        ]
      }
    ]
  },
  {
    "id": "52b2d923-70e2-57f4-8542-104feba1c00b",
    "title": "Холод в июле",
    "originalTitle": "Cold in July",
    "year": 2014,
    "description": "Ричард Дэйн, тихий и безобидный мужчина, случайно застрелил забравшегося в его дом грабителя. Полиция опознала в убитом давно находящегося в розыске преступника, труп забрали и быстро похоронили. Однако вскоре появляется отец погибшего, Бен Рассел, живущий по принципу «око за око». И теперь Дэйну приходится защищать себя и своего ребенка. А вскоре в полицейском участке на доске с фотографиями разыскиваемых преступников он видит знакомую фамилию Рассел, но абсолютно незнакомое лицо. Полицейские подставили его или произошла трагическая ошибка? Вместе с Беном и его другом, частным детективом Джимом, он начинает нешуточное сражение за торжество справедливости.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/d76dccd3-0bf3-4ed8-9b36-39a8be53a04f/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "811709",
        "rating": 6.487,
        "genres": [
          "триллер",
          "криминал",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "9c33510f-c10e-5c31-9aae-ac919292128f",
    "title": "Боб Дилан: Никому не известный",
    "originalTitle": "A Complete Unknown",
    "year": 2024,
    "description": "1965 год. На музыкальном фестивале в Ньюпорте производит фурор выступление молодого Боба Дилана.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/9784475/d1a0565d-9e27-4c98-8834-4d47d0c8dd53/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5276455",
        "rating": 6.772,
        "genres": [
          "биография",
          "музыка",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "18a61f25-bf88-5b42-af9e-3c1e85ff6483",
    "title": "Блуждающая Земля 2",
    "originalTitle": "Liu lang di qiu 2",
    "year": 2023,
    "description": "Когда становится известно, что в течение 300 лет Солнце погаснет, Объединённое правительство Земли рассматривает два варианта преодоления кризиса: оцифровка сознания с помощью квантовых компьютеров серии 550 и, как следствие, вечная жизнь; и проект «Шагающая гора» — установка по всему миру гигантских двигателей, с помощью которых можно будет отправить Землю на поиски нового места. У обоих вариантов имеются противники, и в 2044 году на космический лифт и центр подготовки пилотов совершается нападение.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/8dab304f-4113-4de4-a04b-4158410bf2a9/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "2000017",
        "rating": 6.796,
        "genres": [
          "фантастика",
          "боевик",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "0281c433-2eef-5222-8c82-de1c09c900fa",
    "title": "День разоблачения",
    "originalTitle": "Disclosure Day",
    "year": 2026,
    "description": "Бывший сотрудник секретной правительственной организации Дэниэл Келлнер вместе со своей девушкой бежит от бывших работодателей. Он украл некие секретные материалы и считает, что их содержимое должно быть обнародовано. Тем временем Маргарет Фэйрчайлд, обычная ведущая прогноза погоды на канзасском телеканале, внезапно начинает говорить на нескольких языках, а в прямом эфире издаёт странные цокающие звуки и теряет сознание. Врачи не находят у неё ничего подозрительного, и, сбежав из больницы, Маргарет вдруг понимает, что ей нужно найти Келлнера.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/9784475/43c91374-4134-4c44-b402-794f3dfb3cf1/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4510025",
        "rating": 6.139,
        "genres": [
          "фантастика",
          "триллер"
        ]
      }
    ]
  },
  {
    "id": "bd0cfe07-68a0-592b-965e-93ba304b5252",
    "title": "F1",
    "originalTitle": "F1",
    "year": 2025,
    "description": "В 1990-х Сонни Хейс был восходящей звездой «Формулы-1», но после серьёзной аварии ушёл из большого спорта. 30 лет спустя Сонни живёт в трейлере и зарабатывает участием в различных гонках и чемпионатах. Однажды к нему обращается старый друг Рубен Сервантес, тоже в прошлом гонщик, а ныне владелец гоночной команды-аутсайдера, с просьбой присоединиться к ним в качестве второго пилота и наставника для молодого многообещающего новичка.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10835644/e07d6e9d-ccea-4117-9f0a-e05dedd11d36/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5003510",
        "rating": 8.147,
        "genres": [
          "драма",
          "спорт"
        ]
      }
    ]
  },
  {
    "id": "76b424a2-1c51-5677-b1f7-2d93e73b5216",
    "title": "Фантастические твари: Тайны Дамблдора",
    "originalTitle": "Fantastic Beasts: The Secrets of Dumbledore",
    "year": 2022,
    "description": "Профессор Альбус Дамблдор узнаёт, что могущественный тёмный волшебник Геллерт Грин-де-Вальд планирует захватить власть над миром. Понимая, что не сможет остановить его в одиночку, Дамблдор просит магозоолога Ньюта Саламандера возглавить команду выдающихся волшебников и одного отважного магла-пекаря. Им предстоят невероятно опасные приключения, встреча со старыми и укрощение новых магических существ и борьба со сторонниками Грин-де-Вальда, которых становится всё больше.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/07c1d9a4-5c35-4695-b23b-99ca9b8f37d2/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "843772",
        "rating": 6.122,
        "genres": [
          "фэнтези",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "c451c2f7-29a8-5696-8f85-9014e351ba63",
    "title": "Сердце зверя",
    "originalTitle": "Heart of the Beast",
    "year": 2026,
    "description": "Спецназовец в отставке Джеймс Белмонт и его боевой пёс Один, травмированные на войне, путешествуют на небольшом самолёте по Аляске. Во время очередного перелёта у Джеймса случается приступ, самолёт теряет управление и разбивается, а Одина выбрасывает в лесной массив. Чудом уцелев, Джеймс и Один пытаются выжить посреди дикой природы и добраться до цивилизации.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10812607/693578f4-a948-405d-b659-7a0964fa089a/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "7077372",
        "rating": 7.298,
        "genres": [
          "приключения",
          "триллер",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "a5f97be1-f859-54bb-a80b-699b28796c6d",
    "title": "Night Hoppers",
    "originalTitle": "Night Hoppers",
    "year": 2021,
    "description": "",
    "posterUrl": "",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1310808",
        "genres": [
          "короткометражка",
          "драма",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "cb96f13d-6aaa-5c28-ba85-fb1398ea75b4",
    "title": "Kpop",
    "originalTitle": "Kpop",
    "year": 2018,
    "description": "",
    "posterUrl": "",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1190547",
        "genres": [
          "короткометражка",
          "комедия",
          "музыка"
        ]
      }
    ]
  },
  {
    "id": "f68c996f-0dc8-55e4-b56b-308c64241337",
    "title": "Трудности перевода",
    "originalTitle": "Lost in Translation",
    "year": 2003,
    "description": "Токио, ночь, фешенебельный бар дорогого отеля. Спасаясь от бессонницы, здесь встречаются двое американцев: немолодой телеактер Боб Харрис и симпатичная девушка Шарлотта. Он снимается в японской рекламе виски, а она приехала вместе с мужем, оба - потерялись в этом незнакомом городе. ",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1629390/f3244f35-75a5-41a1-94a5-e07980c54e1e/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5930",
        "rating": 7.224,
        "genres": [
          "драма",
          "мелодрама"
        ]
      }
    ]
  },
  {
    "id": "2658b009-ec2a-5a72-b01f-02ca4c223a07",
    "title": "Казнить нельзя помиловать",
    "originalTitle": "Mercy",
    "year": 2026,
    "description": "Ближайшее будущее, Лос-Анджелес. Для борьбы с высоким уровнем преступности правительство начинает использовать судебную ИИ-систему «Милосердие», которая определяет, виновен ли подозреваемый, и сама приводит приговор в исполнение. Через два года в кресле обвиняемого оказывается заслуженный полицейский Крис Рейвен, который сам отправил на суд «Милосердия» первого преступника. Крису вменяется убийство собственной жены, и у него есть всего 90 минут, чтобы доказать бездушной машине свою невиновность.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10809116/5a333bfd-5da3-49a3-9dc9-74a1c6c4d354/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5453060",
        "rating": 6.719,
        "genres": [
          "детектив",
          "триллер",
          "боевик",
          "фантастика"
        ]
      }
    ]
  },
  {
    "id": "cf43a32e-d1d3-5fc6-8041-eb3cb9e62c8b",
    "title": "Майкл",
    "originalTitle": "Michael",
    "year": 2026,
    "description": "История жизни короля поп-музыки Майкла Джексона.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4486362/a4a9fe57-d119-4d84-b326-2e9b70087bc8/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5437614",
        "rating": 7.986,
        "genres": [
          "биография",
          "музыка",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "b94a282e-3ee1-535a-a302-fb801c8b2ee4",
    "title": "Миссия невыполнима: Финальная расплата",
    "originalTitle": "Mission: Impossible - The Final Reckoning",
    "year": 2025,
    "description": "Искусственный интеллект Entity готовится уничтожить человечество, постепенно перехватывая контроль над ядерными арсеналами мировых держав. У Итана Ханта и его команды есть лишь 72 часа, чтобы найти устройство с исходным кодом Entity, которое находится на затонувшей российской подводной лодке «Севастополь», и предотвратить глобальную катастрофу.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4486362/4a7274d1-f95e-4346-bee6-97952ff5f942/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1229683",
        "rating": 6.896,
        "genres": [
          "боевик",
          "триллер",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "15a83bc7-6cc5-5898-ae1f-5805d669d7be",
    "title": "Битва за битвой",
    "originalTitle": "One Battle After Another",
    "year": 2025,
    "description": "В 2000-х Пэт Калхун вместе со своей девушкой состоял в леворадикальной экстремистской группировке, и когда во время одного из их налётов произошло убийство, боевые товарищи были вынуждены порознь пуститься в бега. 16 лет спустя мужчина живёт в Южной Калифорнии под именем Боб Фергюсон и воспитывает дочь-подростка, которой из-за постоянной паранойи запрещает даже иметь мобильный телефон. Опасения Боба оказываются не напрасными, когда старый противник полковник Локджо открывает на них с дочерью охоту.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4483445/38eae397-547c-42de-9fb5-c2720ae8cc9a/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5437094",
        "rating": 6.947,
        "genres": [
          "боевик",
          "триллер",
          "драма",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "471b2827-2220-5f64-acbb-16ea33e0a426",
    "title": "Проект «Конец света»",
    "originalTitle": "Project Hail Mary",
    "year": 2026,
    "description": "Микробиолог Райленд Грейс просыпается на космическом корабле, не помня ни себя, ни свою миссию. Мужчина выясняет, что он — единственный выживший из экипажа, отправленного к звезде Тау Кита в поисках спасения от катастрофы на Земле. Чтобы найти решение, Райленду предстоит положиться на свои обширные научные знания и изобретательность, но, возможно, ему не придётся искать в одиночку.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10703959/ce97c5a2-eb29-4f42-b229-ca69cb05b2ae/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1382256",
        "rating": 8.366,
        "genres": [
          "фантастика",
          "комедия",
          "драма",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "4667bdb9-d75c-5585-a76a-1eec86824d88",
    "title": "Грешники",
    "originalTitle": "Sinners",
    "year": 2025,
    "description": "1932 год. После долгих лет отсутствия близнецы Смок и Стэк возвращаются в родной городок в дельте Миссисипи. Они успели повоевать в траншеях Первой мировой, а потом стали гангстерами в Чикаго. Братья выкупают у белого расиста территорию с хозяйственными постройками, чтобы открыть там музыкальный бар для рабочих с плантации. Гвоздь программы на открытии — сын пастора, которому близнецы когда-то подарили гитару, и он играет блюз так хорошо, что привлекает внимание оказавшегося поблизости ирландского вампира.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4716873/fcb9a6e7-878c-4a5e-847f-467aeb715366/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5499518",
        "rating": 6.661,
        "genres": [
          "ужасы",
          "музыка"
        ]
      }
    ]
  },
  {
    "id": "a190426e-3fe4-5a90-8a5d-8026ef8c2449",
    "title": "Ускорение",
    "originalTitle": "Slingshot",
    "year": 2024,
    "description": "Группа астронавтов отправляется в смертельно опасную миссию к спутнику Сатурна Титану и пытается сохранить контроль над реальностью.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4716873/c05edf25-aca9-446b-bbfc-3078fa7d3c14/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4745337",
        "rating": 6.443,
        "genres": [
          "фантастика",
          "триллер",
          "детектив"
        ]
      }
    ]
  },
  {
    "id": "ccd5c02a-fd6f-53bf-b9da-ebc5f8c96861",
    "title": "Человек-паук: Новый день",
    "originalTitle": "Spider-Man: Brand New Day",
    "year": 2026,
    "description": "Одинокий и повзрослевший Питер Паркер полностью посвящает себя борьбе с преступностью в Нью-Йорке, поскольку 4 года назад после заклинания Доктора Стренджа мир и все близкие забыли его. Но с ростом угроз и нагрузки на Человека-паука его способности претерпевают странные изменения, способные поставить под угрозу его существование. Тем временем в городе случается новая цепочка преступлений, которая приводит к появлению одного из самых опасных противников в жизни Питера.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/9784475/9d8f64fc-dc63-43c5-9279-b6fb527426e2/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5494049",
        "rating": 7.911,
        "genres": [
          "боевик",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "ac80a73a-3fd0-5191-b7ef-e779a05cd785",
    "title": "Последняя дуэль",
    "originalTitle": "The Last Duel",
    "year": 2021,
    "description": "Франция, конец XIV века. Отношения между рыцарем Жаном де Карружем и его соратником и соседом Жаком Ле Гри постепенно портятся, и дело доходит до неразрешимого конфликта. Оскорблённый Карруж обращается за помощью к королю Франции Карлу VI, и тот постановляет — противники должны решить спор в смертельной дуэли.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4774061/a9819b63-adb1-472a-8711-88736a021f16/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1289738",
        "rating": 7.359,
        "genres": [
          "история",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "433aecbf-3cdc-5097-8ad9-7f95e017f47d",
    "title": "Мафиози",
    "originalTitle": "The Alto Knights",
    "year": 2024,
    "description": "Нью-Йорк, середина 1950-х. Вышедший из тюрьмы Вито Дженовезе узнаёт, что его должность босса мафиозной семьи теперь занимает Фрэнк Костелло, которому он должен подчиняться. Не желая мириться с потерей власти, Дженовезе начинает готовить заговор за спиной у своего нового босса с целью его убить.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10809116/a7017f4d-c20d-48a9-a627-39503e339f4f/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5105864",
        "rating": 5.99,
        "genres": [
          "криминал",
          "биография",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "21ef4377-6bf3-59ae-8ab0-6de2f21a3744",
    "title": "Собачьи звёзды",
    "originalTitle": "The Dog Stars",
    "year": 2026,
    "description": "2035 год. Вирус истребил большую часть человечества, а выжившим приходится справляться не только с разрухой, но и с нападениями мародёров. Механик и пилот Хиг, потерявший жену и маленького ребёнка во время эпидемии, живёт вместе с псом Джаспером и суровым и циничным Бэнгли в самолётном ангаре на заброшенном аэродроме в Колорадо, периодически вылетая на разведку и пополнение припасов в Денвер. Однажды во время ночной атаки чужаков Джаспер погибает, и Хиг решает улететь на поиски города Гранд-Джанкшен, откуда он неоднократно ловил радиосигнал.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10953618/675ec1da-e2cc-48dc-b441-66a309f68db2/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "6548088",
        "rating": 6.399,
        "genres": [
          "фантастика",
          "драма",
          "боевик"
        ]
      }
    ]
  },
  {
    "id": "4be64b22-c556-592f-98ce-7e4d3ba833ef",
    "title": "За пивом!",
    "originalTitle": "The Greatest Beer Run Ever",
    "year": 2022,
    "description": "1967 год. Чтобы морально поддержать воюющих во Вьетнаме друзей, Чики Донохью решает самолично угостить их американским пивом. Поездка, начавшаяся как спонтанная авантюра, в корне меняет его взгляды на жизнь и войну.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/70f5e1af-eaf0-41be-b806-1d8cb85f68f7/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1389553",
        "rating": 7.354,
        "genres": [
          "военный",
          "драма",
          "история"
        ]
      }
    ]
  },
  {
    "id": "d0b3513b-4d6a-5481-97a5-945a76a51c57",
    "title": "Дьявол в деталях",
    "originalTitle": "The Little Things",
    "year": 2020,
    "description": "Октябрь 1990 года. Уже немолодого заместителя окружного шерифа Джо Дикона по прозвищу Дики отправляют с мелким поручением в Лос-Анджелес. Именно тут пять лет назад он был уважаемым детективом, но одно расследование испортило ему жизнь и подорвало здоровье. Дики знакомится с молодым амбициозным коллегой Джимом Бэкстером, который ведёт дело об убийствах, подозрительно напоминающих те самые — нераскрытые пятилетней давности. Дики решает задержаться в командировке, на этот раз довести дело до конца и вычислить маньяка любой ценой.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1629390/b3523148-1b6a-41b1-a2df-c668e2a4deb8/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1290490",
        "rating": 6.562,
        "genres": [
          "детектив",
          "криминал",
          "триллер",
          "драма"
        ]
      }
    ]
  },
  {
    "id": "1508c172-d429-5c4e-a89e-7b6abe232f35",
    "title": "Дом на другой стороне",
    "originalTitle": "The Night House",
    "year": 2020,
    "description": "После внезапной смерти мужа скорбящая вдова разбирает его вещи в загородном доме на берегу озера. Сначала её мучают настолько реалистичные пугающие сновидения, что женщина уже готова поверить в призраков, а потом она находит странные чертежи их дома. Вскоре выяснится, что у любимого супруга были от неё секреты.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1629390/90727e1a-54c2-456d-9a72-ba8e5457bb67/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "1271405",
        "rating": 6.023,
        "genres": [
          "ужасы",
          "детектив"
        ]
      }
    ]
  },
  {
    "id": "7bb3a4f9-fa35-510b-bd5b-c4710900f2c2",
    "title": "Одиссея",
    "originalTitle": "The Odyssey",
    "year": 2026,
    "description": "Прошло уже восемь лет после падения Трои, а царица Итаки Пенелопа всё ещё ждёт возвращения Одиссея из военного похода. Пока во дворце непрестанно пируют претенденты на её руку, а также на пустующий трон, и требуют выбрать одного из них, подросший принц Телемах отправляется к царю Спарты Менелаю, чтобы разузнать что-нибудь об отце. Тем временем почти потерявший память Одиссей проводит безмятежные дни на далёком острове нимфы Калипсо и мучительно вспоминает трагический путь с остатками войска из Трои — путешествие, в котором выжил он один.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10592371/b0bccf5e-1740-4c46-ae4a-3566f2710ea2/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "6385370",
        "rating": 7.979,
        "genres": [
          "фэнтези",
          "боевик",
          "приключения"
        ]
      }
    ]
  },
  {
    "id": "ac99e027-8b01-587f-ab22-176f454c935d",
    "title": "Лакомый кусок",
    "originalTitle": "The Rip",
    "year": 2025,
    "description": "Майами. Убита сотрудница опергруппы отдела по борьбе с наркотиками. ФБР допрашивает её коллег, полагая, что кто-то из них может быть причастен к убийству. Тем же вечером опергруппа по наводке отправляется в пригородный дом, где могут быть спрятаны деньги наркокартеля, но на месте вместо нескольких сотен тысяч обнаруживается гораздо большая сумма. Напряжение нарастает, оперативникам начинают поступать звонки с угрозами, и, кажется, среди них притаился предатель.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4486454/801945c2-0d9a-45e5-9fbf-a007e53c1a35/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "6398494",
        "rating": 6.582,
        "genres": [
          "триллер",
          "криминал",
          "боевик"
        ]
      }
    ]
  },
  {
    "id": "196e3f8f-1542-5fdc-8ac2-78880bc0753d",
    "title": "Гнев улья",
    "originalTitle": "The Rivals of Amziah King",
    "year": 2025,
    "description": "Небольшой город в штате Оклахома. Харизматичный Амзиа Кинг руководит группой блюграсс-музыкантов и одновременно управляет ведущим в городе предприятием по производству мёда. Однажды в город возвращается Катери, его приёмная дочь, и Амзиа решает восстановить связь и привлечь девушку к семейному бизнесу, предложив вместе с ним ухаживать за пасекой. Катери с радостью соглашается и постепенно втягивается в новое для неё дело. Но однажды все ульи похищают.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10812607/4c72a50f-b69f-4613-aefd-ac5754a16b3a/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "5367673",
        "rating": 6.136,
        "genres": [
          "драма",
          "комедия",
          "детектив",
          "криминал",
          "музыка"
        ]
      }
    ]
  },
  {
    "id": "a50954e3-54c2-5712-a7a3-52ab69066ce0",
    "title": "Восставший",
    "originalTitle": "The Uprising",
    "year": 2026,
    "description": "1381 год, Англия охвачена беспорядками. Во главе восставших оказывается обычный крестьянин Пахарь, чья семья погибла во время эпидемии чумы. Он никогда не мечтал стать лидером, но именно ему предстоит изменить ход истории.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10703859/a053f606-18fd-4a83-bbba-21063d9ed4ea/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "8005532",
        "rating": 6.813,
        "genres": [
          "боевик",
          "драма",
          "военный",
          "история"
        ]
      }
    ]
  },
  {
    "id": "48ff8642-3dd1-51fa-a46e-3980f75e26f3",
    "title": "Сны поездов",
    "originalTitle": "Train Dreams",
    "year": 2025,
    "description": "Начало XX века. Лесоруб и железнодорожник Роберт Грейниер проводит многие месяцы вдали от дома на работе: он валит лес, укладывает шпалы и помогает строить мосты. Он становится свидетелем не только того, как жизнь и страна вокруг него меняются, но и того, какой ценой даются эти изменения простым рабочим и трудовым мигрантам.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10703959/c503c8e1-ed5f-4708-b5a9-05dcd8a88986/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "6408658",
        "rating": 7.515,
        "genres": [
          "драма"
        ]
      }
    ]
  },
  {
    "id": "1fb8112c-f38f-5387-8e24-39f8d84b416c",
    "title": "Настройщик",
    "originalTitle": "Tuner",
    "year": 2025,
    "description": "Нью-Йорк. Жизнь Ники — страдающего гиперакузией талантливого настройщика фортепиано — переворачивается с ног на голову, когда он обнаруживает, что его навыки и тонкий слух настройки можно применять для взлома сейфов. Когда его пожилой наставник и партнёр Гарри попадает в больницу, парень решает присоединиться к банде грабителей, чтобы помочь оплатить счета за лечение.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10703859/a1b23635-40fe-406b-8e54-a7104d654820/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "7518867",
        "rating": 7.072,
        "genres": [
          "драма",
          "мелодрама",
          "криминал",
          "музыка"
        ]
      }
    ]
  },
  {
    "id": "cd5c2f3d-91cf-5cb4-abfc-fac0252239c9",
    "title": "Жестокая ночь",
    "originalTitle": "Violent Night",
    "year": 2022,
    "description": "В канун Рождества вооружённая группа захватывает в заложники состоятельную семью, ведь в сейфе находится большой куш — 300 миллионов долларов. Незадолго до этого захваченные в плен родители подарили 7-летней дочери рацию, по которой можно связаться с Сантой. И брутальный Санта не бросит девочку в беде.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4303601/eeb13173-7d08-4699-98f4-98d568fe28bc/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "4860756",
        "rating": 6.597,
        "genres": [
          "фэнтези",
          "боевик",
          "триллер",
          "комедия",
          "криминал"
        ]
      }
    ]
  },
  {
    "id": "c5aafe83-f459-5bb7-bc52-36a1b9fc2058",
    "title": "Обитель зла",
    "originalTitle": "Resident Evil",
    "year": 2002,
    "description": "В гигантской подземной лаборатории выходит из-под контроля опаснейший вирус и мгновенно превращает своих жертв в прожорливых зомби. Достаточно одного их укуса или царапины, чтобы человек стал обезумевшим пожирателем живой плоти.\n\nВоенные посылают в кишащий голодными монстрами секретный комплекс отряд спецназа, к которому присоединяются Элис и полицейский Мэтт. У них есть только три часа, чтобы уничтожить вирус.",
    "posterUrl": "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/0da58a98-b9cb-4663-a320-6e6481a306b8/600x900",
    "type": MediaType.Movie,
    "aggregators": [
      {
        "type": AggregatorType.Kinopoisk,
        "id": "801",
        "rating": 7.56,
        "genres": [
          "ужасы",
          "боевик",
          "фантастика"
        ]
      }
    ]
  }
];
