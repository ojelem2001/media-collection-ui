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
    "posterUrl": "https://m.media-amazon.com/images/M/MV5BMDRlZWZjZjYtYzY2NS00ZWVjLTkwYzAtZTA2ZDAzMGRiYmYwXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg",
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
    "id": "5cfb93d3-12ed-509d-81ac-38b8f9308614",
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
  }
];
