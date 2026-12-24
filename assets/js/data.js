/* ДОМ ПО-НЕМЕЦКИ — лексический минимум A1–A2 */

const CATEGORIES = [
  { id:'all',     label:'Всё',        ic:'🏡' },
  { id:'wohnung', label:'Жильё',      ic:'🏢' },
  { id:'zimmer',  label:'Комнаты',    ic:'🚪' },
  { id:'moebel',  label:'Мебель',     ic:'🛋️' },
  { id:'kueche',  label:'Кухня',      ic:'🍳' },
  { id:'bad',     label:'Ванная',     ic:'🛁' },
  { id:'gemuet',  label:'Уют',        ic:'🕯️' },
  { id:'verb',    label:'Глаголы',    ic:'🔑' },
  { id:'phrase',  label:'Фразы',      ic:'💬' }
];

const VOCAB = [
  /* ───── ЖИЛЬЁ ───── */
  { cat:'wohnung', art:'das', w:'Haus',        pl:'die Häuser',      ru:'дом',                 ic:'🏠', ex:['Wir wohnen in einem alten Haus.','Мы живём в старом доме.'] },
  { cat:'wohnung', art:'die', w:'Wohnung',     pl:'die Wohnungen',   ru:'квартира',            ic:'🏢', ex:['Die Wohnung ist hell und ruhig.','Квартира светлая и тихая.'] },
  { cat:'wohnung', art:'das', w:'Zimmer',      pl:'die Zimmer',      ru:'комната',             ic:'🚪', ex:['Die Wohnung hat drei Zimmer.','В квартире три комнаты.'] },
  { cat:'wohnung', art:'die', w:'WG',          pl:'die WGs',         ru:'совместная квартира', ic:'👥', ex:['Ich wohne in einer WG mit zwei Freunden.','Я снимаю квартиру вместе с двумя друзьями.'] },
  { cat:'wohnung', art:'der', w:'Altbau',      pl:'die Altbauten',   ru:'старый фонд',         ic:'🏛️', ex:['Im Altbau sind die Decken hoch.','В старом фонде высокие потолки.'] },
  { cat:'wohnung', art:'der', w:'Neubau',      pl:'die Neubauten',   ru:'новостройка',         ic:'🏗️', ex:['Der Neubau ist teurer, aber wärmer.','Новостройка дороже, но теплее.'] },
  { cat:'wohnung', art:'das', w:'Erdgeschoss', pl:'—',               ru:'первый этаж',         ic:'⬇️', ex:['Wir wohnen im Erdgeschoss.','Мы живём на первом этаже.'] },
  { cat:'wohnung', art:'der', w:'Stock',       pl:'die Stockwerke',  ru:'этаж',                ic:'🔢', ex:['Ich wohne im dritten Stock.','Я живу на четвёртом этаже (по-русски).'] },
  { cat:'wohnung', art:'der', w:'Aufzug',      pl:'die Aufzüge',     ru:'лифт',                ic:'🛗', ex:['Der Aufzug ist schon wieder kaputt.','Лифт снова сломан.'] },
  { cat:'wohnung', art:'die', w:'Treppe',      pl:'die Treppen',     ru:'лестница',            ic:'🪜', ex:['Die Treppe knarrt bei jedem Schritt.','Лестница скрипит на каждом шагу.'] },
  { cat:'wohnung', art:'der', w:'Keller',      pl:'die Keller',      ru:'подвал',              ic:'🔦', ex:['Die Fahrräder stehen im Keller.','Велосипеды стоят в подвале.'] },
  { cat:'wohnung', art:'der', w:'Dachboden',   pl:'die Dachböden',   ru:'чердак',              ic:'📦', ex:['Auf dem Dachboden liegt alter Kram.','На чердаке лежит старый хлам.'] },
  { cat:'wohnung', art:'der', w:'Balkon',      pl:'die Balkone',     ru:'балкон',              ic:'🌤️', ex:['Im Sommer frühstücken wir auf dem Balkon.','Летом мы завтракаем на балконе.'] },
  { cat:'wohnung', art:'der', w:'Garten',      pl:'die Gärten',      ru:'сад',                 ic:'🌳', ex:['Der Garten ist klein, aber schön.','Сад маленький, но красивый.'] },
  { cat:'wohnung', art:'der', w:'Flur',        pl:'die Flure',       ru:'коридор, прихожая',   ic:'🧥', ex:['Die Jacken hängen im Flur.','Куртки висят в прихожей.'] },
  { cat:'wohnung', art:'die', w:'Tür',         pl:'die Türen',       ru:'дверь',               ic:'🚪', ex:['Mach bitte die Tür zu.','Закрой, пожалуйста, дверь.'] },
  { cat:'wohnung', art:'das', w:'Fenster',     pl:'die Fenster',     ru:'окно',                ic:'🪟', ex:['Das Fenster geht nach Süden.','Окно выходит на юг.'] },
  { cat:'wohnung', art:'die', w:'Wand',        pl:'die Wände',       ru:'стена',               ic:'🧱', ex:['An der Wand hängt ein Bild.','На стене висит картина.'] },
  { cat:'wohnung', art:'die', w:'Miete',       pl:'die Mieten',      ru:'арендная плата',      ic:'💶', ex:['Die Miete beträgt 800 Euro.','Аренда составляет 800 евро.'] },
  { cat:'wohnung', art:'der', w:'Vermieter',   pl:'die Vermieter',   ru:'арендодатель',        ic:'🤝', ex:['Der Vermieter wohnt nebenan.','Арендодатель живёт по соседству.'] },
  { cat:'wohnung', art:'der', w:'Nachbar',     pl:'die Nachbarn',    ru:'сосед',               ic:'👋', ex:['Die Nachbarn sind sehr nett.','Соседи очень милые.'] },
  { cat:'wohnung', art:'der', w:'Umzug',       pl:'die Umzüge',      ru:'переезд',             ic:'🚚', ex:['Der Umzug war anstrengend.','Переезд был утомительным.'] },
  { cat:'wohnung', art:'der', w:'Schlüssel',   pl:'die Schlüssel',   ru:'ключ',                ic:'🔑', ex:['Ich habe den Schlüssel vergessen.','Я забыл ключ.'] },
  { cat:'wohnung', art:'der', w:'Quadratmeter',pl:'die Quadratmeter',ru:'квадратный метр',     ic:'📐', ex:['Sie ist 60 Quadratmeter groß.','Она площадью 60 квадратных метров.'] },

  /* ───── КОМНАТЫ ───── */
  { cat:'zimmer', art:'das', w:'Wohnzimmer',   pl:'die Wohnzimmer',  ru:'гостиная',            ic:'🛋️', ex:['Abends sitzen wir im Wohnzimmer.','Вечером мы сидим в гостиной.'] },
  { cat:'zimmer', art:'das', w:'Schlafzimmer', pl:'die Schlafzimmer',ru:'спальня',             ic:'🛏️', ex:['Das Schlafzimmer ist sehr klein.','Спальня очень маленькая.'] },
  { cat:'zimmer', art:'die', w:'Küche',        pl:'die Küchen',      ru:'кухня',               ic:'🧑‍🍳', ex:['In der Küche riecht es gut.','На кухне вкусно пахнет.'] },
  { cat:'zimmer', art:'das', w:'Badezimmer',   pl:'die Badezimmer',  ru:'ванная комната',      ic:'🧼', ex:['Das Badezimmer hat kein Fenster.','В ванной нет окна.'] },
  { cat:'zimmer', art:'das', w:'Kinderzimmer', pl:'die Kinderzimmer',ru:'детская',             ic:'🧸', ex:['Im Kinderzimmer liegt alles herum.','В детской всё разбросано.'] },
  { cat:'zimmer', art:'das', w:'Arbeitszimmer',pl:'die Arbeitszimmer',ru:'кабинет',            ic:'💼', ex:['Ich arbeite im Arbeitszimmer.','Я работаю в кабинете.'] },
  { cat:'zimmer', art:'die', w:'Toilette',     pl:'die Toiletten',   ru:'туалет',              ic:'🚽', ex:['Die Toilette ist gleich rechts.','Туалет сразу направо.'] },
  { cat:'zimmer', art:'der', w:'Abstellraum',  pl:'die Abstellräume',ru:'кладовка',            ic:'🗃️', ex:['Der Staubsauger steht im Abstellraum.','Пылесос стоит в кладовке.'] },
  { cat:'zimmer', art:'die', w:'Garage',       pl:'die Garagen',     ru:'гараж',               ic:'🚗', ex:['Das Auto steht in der Garage.','Машина стоит в гараже.'] },
  { cat:'zimmer', art:'der', w:'Eingang',      pl:'die Eingänge',    ru:'вход',                ic:'🔓', ex:['Der Eingang ist auf der Rückseite.','Вход с обратной стороны.'] },

  /* ───── МЕБЕЛЬ ───── */
  { cat:'moebel', art:'das', w:'Sofa',         pl:'die Sofas',       ru:'диван',               ic:'🛋️', ex:['Die Katze liegt auf dem Sofa.','Кошка лежит на диване.'] },
  { cat:'moebel', art:'der', w:'Sessel',       pl:'die Sessel',      ru:'кресло',              ic:'💺', ex:['Opas Sessel steht am Fenster.','Дедушкино кресло стоит у окна.'] },
  { cat:'moebel', art:'der', w:'Stuhl',        pl:'die Stühle',      ru:'стул',                ic:'🪑', ex:['Wir brauchen noch zwei Stühle.','Нам нужны ещё два стула.'] },
  { cat:'moebel', art:'der', w:'Tisch',        pl:'die Tische',      ru:'стол',                ic:'🪵', ex:['Unter dem Tisch schläft der Hund.','Под столом спит собака.'] },
  { cat:'moebel', art:'das', w:'Bett',         pl:'die Betten',      ru:'кровать',             ic:'🛏️', ex:['Das Bett ist frisch bezogen.','Кровать свежезастелена.'] },
  { cat:'moebel', art:'der', w:'Schrank',      pl:'die Schränke',    ru:'шкаф',                ic:'🗄️', ex:['Im Schrank ist kein Platz mehr.','В шкафу больше нет места.'] },
  { cat:'moebel', art:'das', w:'Regal',        pl:'die Regale',      ru:'полка, стеллаж',      ic:'📚', ex:['Stell das Buch ins Regal.','Поставь книгу на полку.'] },
  { cat:'moebel', art:'die', w:'Kommode',      pl:'die Kommoden',    ru:'комод',               ic:'🧳', ex:['Die Kommode war vom Flohmarkt.','Комод — с блошиного рынка.'] },
  { cat:'moebel', art:'der', w:'Teppich',      pl:'die Teppiche',    ru:'ковёр',               ic:'🧵', ex:['Auf dem Teppich spielen die Kinder.','На ковре играют дети.'] },
  { cat:'moebel', art:'der', w:'Vorhang',      pl:'die Vorhänge',    ru:'штора',               ic:'🎭', ex:['Zieh bitte die Vorhänge zu.','Задёрни, пожалуйста, шторы.'] },
  { cat:'moebel', art:'das', w:'Kissen',       pl:'die Kissen',      ru:'подушка',             ic:'💤', ex:['Zwischen den Kissen liegt die Fernbedienung.','Между подушками лежит пульт.'] },
  { cat:'moebel', art:'die', w:'Decke',        pl:'die Decken',      ru:'одеяло; потолок',     ic:'🧣', ex:['Nimm dir eine Decke, es ist kalt.','Возьми одеяло, холодно.'] },
  { cat:'moebel', art:'die', w:'Lampe',        pl:'die Lampen',      ru:'лампа',               ic:'💡', ex:['Neben der Lampe steht ein Sessel.','Рядом с лампой стоит кресло.'] },
  { cat:'moebel', art:'der', w:'Spiegel',      pl:'die Spiegel',     ru:'зеркало',             ic:'🪞', ex:['Der Spiegel hängt im Flur.','Зеркало висит в прихожей.'] },
  { cat:'moebel', art:'das', w:'Bild',         pl:'die Bilder',      ru:'картина',             ic:'🖼️', ex:['Das Bild hängt schief.','Картина висит криво.'] },
  { cat:'moebel', art:'der', w:'Schreibtisch', pl:'die Schreibtische',ru:'письменный стол',    ic:'🖥️', ex:['Auf dem Schreibtisch herrscht Chaos.','На письменном столе хаос.'] },

  /* ───── КУХНЯ ───── */
  { cat:'kueche', art:'der', w:'Kühlschrank',  pl:'die Kühlschränke',ru:'холодильник',         ic:'🧊', ex:['Der Kühlschrank ist wieder leer.','Холодильник снова пустой.'] },
  { cat:'kueche', art:'der', w:'Herd',         pl:'die Herde',       ru:'плита',               ic:'🔥', ex:['Der Herd ist noch heiß.','Плита ещё горячая.'] },
  { cat:'kueche', art:'der', w:'Backofen',     pl:'die Backöfen',    ru:'духовка',             ic:'♨️', ex:['Der Kuchen ist im Backofen.','Пирог в духовке.'] },
  { cat:'kueche', art:'die', w:'Spülmaschine', pl:'die Spülmaschinen',ru:'посудомоечная машина',ic:'🍽️', ex:['Räum bitte die Spülmaschine aus.','Разгрузи, пожалуйста, посудомойку.'] },
  { cat:'kueche', art:'die', w:'Waschmaschine',pl:'die Waschmaschinen',ru:'стиральная машина', ic:'🧺', ex:['Die Waschmaschine läuft seit einer Stunde.','Стиральная машина работает уже час.'] },
  { cat:'kueche', art:'die', w:'Mikrowelle',   pl:'die Mikrowellen', ru:'микроволновка',       ic:'📻', ex:['In der Mikrowelle wird es schneller.','В микроволновке будет быстрее.'] },
  { cat:'kueche', art:'der', w:'Wasserkocher', pl:'die Wasserkocher',ru:'электрочайник',       ic:'🫖', ex:['Der Wasserkocher pfeift schon.','Чайник уже свистит.'] },
  { cat:'kueche', art:'die', w:'Kaffeemaschine',pl:'die Kaffeemaschinen',ru:'кофемашина',      ic:'☕', ex:['Ohne Kaffeemaschine kein Morgen.','Без кофемашины нет утра.'] },
  { cat:'kueche', art:'die', w:'Spüle',        pl:'die Spülen',      ru:'кухонная мойка',      ic:'💧', ex:['In der Spüle steht schmutziges Geschirr.','В мойке стоит грязная посуда.'] },
  { cat:'kueche', art:'der', w:'Müll',         pl:'—',               ru:'мусор',               ic:'🗑️', ex:['Bringst du den Müll runter?','Вынесешь мусор?'] },
  { cat:'kueche', art:'der', w:'Topf',         pl:'die Töpfe',       ru:'кастрюля',            ic:'🍲', ex:['Der Topf ist zu klein.','Кастрюля слишком маленькая.'] },
  { cat:'kueche', art:'die', w:'Pfanne',       pl:'die Pfannen',     ru:'сковорода',           ic:'🍳', ex:['Die Pfanne steht auf dem Herd.','Сковорода стоит на плите.'] },
  { cat:'kueche', art:'das', w:'Geschirr',     pl:'—',               ru:'посуда',              ic:'🥣', ex:['Das Geschirr steht im Schrank.','Посуда стоит в шкафу.'] },

  /* ───── ВАННАЯ ───── */
  { cat:'bad', art:'die', w:'Dusche',          pl:'die Duschen',     ru:'душ',                 ic:'🚿', ex:['Die Dusche ist frei.','Душ свободен.'] },
  { cat:'bad', art:'die', w:'Badewanne',       pl:'die Badewannen',  ru:'ванна',               ic:'🛁', ex:['Eine Badewanne wäre ein Traum.','Ванна была бы мечтой.'] },
  { cat:'bad', art:'das', w:'Waschbecken',     pl:'die Waschbecken', ru:'раковина',            ic:'🚰', ex:['Über dem Waschbecken hängt ein Spiegel.','Над раковиной висит зеркало.'] },
  { cat:'bad', art:'das', w:'Handtuch',        pl:'die Handtücher',  ru:'полотенце',           ic:'🧖', ex:['Das Handtuch hängt an der Tür.','Полотенце висит на двери.'] },
  { cat:'bad', art:'die', w:'Seife',           pl:'die Seifen',      ru:'мыло',                ic:'🧼', ex:['Die Seife ist alle.','Мыло закончилось.'] },
  { cat:'bad', art:'die', w:'Zahnbürste',      pl:'die Zahnbürsten', ru:'зубная щётка',        ic:'🪥', ex:['Meine Zahnbürste ist die blaue.','Моя зубная щётка — синяя.'] },
  { cat:'bad', art:'der', w:'Föhn',            pl:'die Föhne',       ru:'фен',                 ic:'💨', ex:['Der Föhn liegt in der Schublade.','Фен лежит в ящике.'] },
  { cat:'bad', art:'die', w:'Heizung',         pl:'die Heizungen',   ru:'отопление, батарея',  ic:'🌡️', ex:['Die Heizung ist kaputt.','Отопление сломалось.'] },

  /* ───── УЮТ ───── */
  { cat:'gemuet', art:'die', w:'Gemütlichkeit',pl:'—',               ru:'уют (то самое)',      ic:'🕯️', ex:['Gemütlichkeit ist bei uns eine Religion.','Уют у нас — религия.'] },
  { cat:'gemuet', art:'die', w:'Kerze',        pl:'die Kerzen',      ru:'свеча',               ic:'🔥', ex:['Zünde bitte die Kerzen an.','Зажги, пожалуйста, свечи.'] },
  { cat:'gemuet', art:'die', w:'Wolldecke',    pl:'die Wolldecken',  ru:'плед',                ic:'🧶', ex:['Unter der Wolldecke ist es warm.','Под пледом тепло.'] },
  { cat:'gemuet', art:'der', w:'Kamin',        pl:'die Kamine',      ru:'камин',               ic:'🏚️', ex:['Vor dem Kamin sitzt die Katze.','Перед камином сидит кошка.'] },
  { cat:'gemuet', art:'die', w:'Lichterkette', pl:'die Lichterketten',ru:'гирлянда',           ic:'✨', ex:['Die Lichterkette hängt am Fenster.','Гирлянда висит на окне.'] },
  { cat:'gemuet', art:'die', w:'Pflanze',      pl:'die Pflanzen',    ru:'растение',            ic:'🪴', ex:['Die Pflanze steht neben dem Fenster.','Растение стоит рядом с окном.'] },
  { cat:'gemuet', art:'der', w:'Tee',          pl:'die Tees',        ru:'чай',                 ic:'🍵', ex:['Ein Tee, eine Decke, ein Buch.','Чай, плед, книга.'] },
  { cat:'gemuet', art:'die', w:'Ruhe',         pl:'—',               ru:'покой, тишина',       ic:'🤫', ex:['Endlich Ruhe im Haus.','Наконец-то в доме тишина.'] },
  { cat:'gemuet', art:'der', w:'Duft',         pl:'die Düfte',       ru:'аромат',              ic:'🌸', ex:['Der Duft von frischem Brot.','Аромат свежего хлеба.'] },
  { cat:'gemuet', art:'das', w:'Nickerchen',   pl:'die Nickerchen',  ru:'дрёма, короткий сон', ic:'😴', ex:['Ein Nickerchen auf dem Sofa.','Подремать на диване.'] },
  { cat:'gemuet', art:'die', w:'Katze',        pl:'die Katzen',      ru:'кошка',               ic:'🐈', ex:['Die Katze springt auf das Sofa.','Кошка запрыгивает на диван.'] },

  /* ───── ГЛАГОЛЫ ───── */
  { cat:'verb', art:null, w:'wohnen',      pl:'er wohnt',      ru:'жить, проживать (где)',   ic:'🏠', ex:['Ich wohne seit drei Jahren hier.','Я живу здесь три года.'] },
  { cat:'verb', art:null, w:'leben',       pl:'er lebt',       ru:'жить (вообще)',           ic:'❤️', ex:['Sie lebt in Deutschland.','Она живёт в Германии.'] },
  { cat:'verb', art:null, w:'mieten',      pl:'er mietet',     ru:'снимать (жильё)',         ic:'💶', ex:['Wir mieten eine Zweizimmerwohnung.','Мы снимаем двухкомнатную квартиру.'] },
  { cat:'verb', art:null, w:'vermieten',   pl:'er vermietet',  ru:'сдавать (жильё)',         ic:'🔑', ex:['Er vermietet das Zimmer an Studenten.','Он сдаёт комнату студентам.'] },
  { cat:'verb', art:null, w:'umziehen',    pl:'er zieht um',   ru:'переезжать',              ic:'🚚', ex:['Im Mai ziehen wir um.','В мае мы переезжаем.'] },
  { cat:'verb', art:null, w:'einrichten',  pl:'er richtet ein',ru:'обставлять',              ic:'🪑', ex:['Wir richten das Zimmer neu ein.','Мы заново обставляем комнату.'] },
  { cat:'verb', art:null, w:'aufräumen',   pl:'er räumt auf',  ru:'наводить порядок',        ic:'🧹', ex:['Räum bitte dein Zimmer auf.','Убери, пожалуйста, свою комнату.'] },
  { cat:'verb', art:null, w:'putzen',      pl:'er putzt',      ru:'мыть, чистить',           ic:'🧽', ex:['Samstags putzen wir die Wohnung.','По субботам мы убираем квартиру.'] },
  { cat:'verb', art:null, w:'staubsaugen', pl:'er saugt Staub',ru:'пылесосить',              ic:'🌀', ex:['Hast du schon gestaubsaugt?','Ты уже пропылесосил?'] },
  { cat:'verb', art:null, w:'lüften',      pl:'er lüftet',     ru:'проветривать',            ic:'🌬️', ex:['Man muss dreimal am Tag lüften.','Проветривать нужно три раза в день.'] },
  { cat:'verb', art:null, w:'heizen',      pl:'er heizt',      ru:'топить, отапливать',      ic:'🌡️', ex:['Im Winter heizen wir mit Gas.','Зимой мы топим газом.'] },
  { cat:'verb', art:null, w:'sich ausruhen',pl:'er ruht sich aus',ru:'отдыхать',             ic:'😌', ex:['Ich ruhe mich eine Stunde aus.','Я отдохну часок.'] },
  { cat:'verb', art:null, w:'einladen',    pl:'er lädt ein',   ru:'приглашать',              ic:'🎉', ex:['Wir laden die Nachbarn ein.','Мы приглашаем соседей.'] },
  { cat:'verb', art:null, w:'stellen',     pl:'er stellt',     ru:'ставить (куда) + Akk',    ic:'⬆️', ex:['Ich stelle die Vase auf den Tisch.','Я ставлю вазу на стол.'] },
  { cat:'verb', art:null, w:'stehen',      pl:'er steht',      ru:'стоять (где) + Dat',      ic:'🧍', ex:['Die Vase steht auf dem Tisch.','Ваза стоит на столе.'] },
  { cat:'verb', art:null, w:'legen',       pl:'er legt',       ru:'класть (куда) + Akk',     ic:'↘️', ex:['Ich lege das Buch auf den Tisch.','Я кладу книгу на стол.'] },
  { cat:'verb', art:null, w:'liegen',      pl:'er liegt',      ru:'лежать (где) + Dat',      ic:'🛌', ex:['Das Buch liegt auf dem Tisch.','Книга лежит на столе.'] },
  { cat:'verb', art:null, w:'hängen',      pl:'er hängt',      ru:'вешать / висеть',         ic:'🖼️', ex:['Das Bild hängt an der Wand.','Картина висит на стене.'] },

  /* ───── ФРАЗЫ ───── */
  { cat:'phrase', art:null, w:'Wo wohnst du?',                pl:'', ru:'Где ты живёшь?',                 ic:'❓', ex:['Wo wohnst du? — In Leipzig.','Где ты живёшь? — В Лейпциге.'] },
  { cat:'phrase', art:null, w:'Ich wohne in einer Wohnung.',  pl:'', ru:'Я живу в квартире.',             ic:'🏢', ex:['Ich wohne in einer kleinen Wohnung.','Я живу в маленькой квартире.'] },
  { cat:'phrase', art:null, w:'Die Wohnung hat drei Zimmer.', pl:'', ru:'В квартире три комнаты.',        ic:'🚪', ex:['Die Wohnung hat drei Zimmer und einen Balkon.','В квартире три комнаты и балкон.'] },
  { cat:'phrase', art:null, w:'Ich wohne im dritten Stock.',  pl:'', ru:'Я живу на третьем этаже (нем.).',ic:'🔢', ex:['Ich wohne im dritten Stock, ohne Aufzug.','Я живу на третьем этаже, без лифта.'] },
  { cat:'phrase', art:null, w:'Wie groß ist die Wohnung?',    pl:'', ru:'Какая площадь у квартиры?',      ic:'📐', ex:['Wie groß ist die Wohnung? — 60 Quadratmeter.','Какая площадь? — 60 квадратов.'] },
  { cat:'phrase', art:null, w:'Die Miete beträgt 800 Euro.',  pl:'', ru:'Аренда составляет 800 евро.',    ic:'💶', ex:['Die Miete beträgt 800 Euro warm.','Аренда 800 евро с коммуналкой.'] },
  { cat:'phrase', art:null, w:'Es gibt einen Balkon.',        pl:'', ru:'Есть балкон.',                   ic:'🌤️', ex:['Es gibt einen Balkon und einen Keller.','Есть балкон и подвал.'] },
  { cat:'phrase', art:null, w:'Es ist sehr gemütlich.',       pl:'', ru:'Здесь очень уютно.',             ic:'🕯️', ex:['Bei euch ist es sehr gemütlich.','У вас очень уютно.'] },
  { cat:'phrase', art:null, w:'Fühl dich wie zu Hause.',      pl:'', ru:'Чувствуй себя как дома.',        ic:'🤗', ex:['Komm rein, fühl dich wie zu Hause.','Заходи, чувствуй себя как дома.'] },
  { cat:'phrase', art:null, w:'Ich bin zu Hause.',            pl:'', ru:'Я дома.',                        ic:'🏡', ex:['Ab sechs bin ich zu Hause.','С шести я дома.'] },
  { cat:'phrase', art:null, w:'Ich gehe nach Hause.',         pl:'', ru:'Я иду домой.',                   ic:'🚶', ex:['Es ist spät, ich gehe nach Hause.','Поздно, я иду домой.'] },
  { cat:'phrase', art:null, w:'Die Wohnung ist hell.',        pl:'', ru:'Квартира светлая.',              ic:'☀️', ex:['Die Wohnung ist hell und ruhig.','Квартира светлая и тихая.'] },
  { cat:'phrase', art:null, w:'Ich suche eine Wohnung.',      pl:'', ru:'Я ищу квартиру.',                ic:'🔍', ex:['Ich suche eine Wohnung bis 700 Euro.','Я ищу квартиру до 700 евро.'] },
  { cat:'phrase', art:null, w:'Wann kann ich sie besichtigen?',pl:'',ru:'Когда я могу её посмотреть?',    ic:'📅', ex:['Wann kann ich die Wohnung besichtigen?','Когда я могу посмотреть квартиру?'] }
];

/* ═══════ ИНТЕРАКТИВНАЯ КОМНАТА: WECHSELPRÄPOSITIONEN ═══════ */
const SPOTS = [
  { id:'sofa',    prep:'auf',    gender:'das', dat:'auf dem Sofa',      akk:'auf das Sofa',      ru:'на диване / на диван',
    woV:'liegt',          whV:'springt',   ruWo:'Кошка лежит на диване.',            ruWh:'Кошка запрыгивает на диван.',     x:206, y:190, s:1 },
  { id:'tisch',   prep:'unter',  gender:'der', dat:'unter dem Tisch',   akk:'unter den Tisch',   ru:'под столом / под стол',
    woV:'sitzt',          whV:'läuft',     ruWo:'Кошка сидит под столом.',           ruWh:'Кошка бежит под стол.',           x:306, y:234, s:.82 },
  { id:'lampe',   prep:'neben',  gender:'die', dat:'neben der Lampe',   akk:'neben die Lampe',   ru:'рядом с лампой / к лампе',
    woV:'sitzt',          whV:'geht',      ruWo:'Кошка сидит рядом с лампой.',       ruWh:'Кошка идёт к лампе.',             x:92,  y:236, s:1 },
  { id:'fenster', prep:'vor',    gender:'das', dat:'vor dem Fenster',   akk:'vor das Fenster',   ru:'перед окном / к окну',
    woV:'sitzt',          whV:'läuft',     ruWo:'Кошка сидит перед окном.',          ruWh:'Кошка бежит к окну.',             x:142, y:236, s:1 },
  { id:'regal',   prep:'in',     gender:'das', dat:'im Regal',          akk:'ins Regal',         ru:'на полке / на полку',
    woV:'sitzt',          whV:'klettert',  ruWo:'Кошка сидит на полке стеллажа.',    ruWh:'Кошка забирается на полку.',      x:348, y:116, s:.58 },
  { id:'teppich', prep:'auf',    gender:'der', dat:'auf dem Teppich',   akk:'auf den Teppich',   ru:'на ковре / на ковёр',
    woV:'schläft',        whV:'legt sich', ruWo:'Кошка спит на ковре.',              ruWh:'Кошка ложится на ковёр.',         x:198, y:252, s:1 },
  { id:'sessel',  prep:'hinter', gender:'der', dat:'hinter dem Sessel', akk:'hinter den Sessel', ru:'за креслом / за кресло',
    woV:'versteckt sich', whV:'läuft',     ruWo:'Кошка прячется за креслом.',        ruWh:'Кошка бежит за кресло.',          x:349, y:230, s:.86 }
];

/* ═══════ ТАБЛИЦА ПРЕДЛОГОВ ═══════ */
const PREPS = [
  { de:'in',       ru:'в, внутри',        ic:'📥' },
  { de:'an',       ru:'у, на (вертикали)',ic:'🧱' },
  { de:'auf',      ru:'на (поверхности)', ic:'⬆️' },
  { de:'unter',    ru:'под',              ic:'⬇️' },
  { de:'über',     ru:'над',              ic:'🔝' },
  { de:'vor',      ru:'перед',            ic:'⏪' },
  { de:'hinter',   ru:'за, позади',       ic:'⏩' },
  { de:'neben',    ru:'рядом с',          ic:'↔️' },
  { de:'zwischen', ru:'между',            ic:'🔀' }
];

/* ═══════ СЛИЯНИЯ ПРЕДЛОГОВ ═══════ */
const MERGES = [
  { full:'in dem',  short:'im',   ex:'im Wohnzimmer',  ru:'в гостиной',  case:'Dativ' },
  { full:'in das',  short:'ins',  ex:'ins Wohnzimmer', ru:'в гостиную',  case:'Akkusativ' },
  { full:'an dem',  short:'am',   ex:'am Fenster',     ru:'у окна',      case:'Dativ' },
  { full:'an das',  short:'ans',  ex:'ans Fenster',    ru:'к окну',      case:'Akkusativ' },
  { full:'auf das', short:'aufs', ex:'aufs Sofa',      ru:'на диван',    case:'Akkusativ' }
];

/* ═══════ ПАРЫ ГЛАГОЛОВ ═══════ */
const PAIRS = [
  { wo:'stehen', wh:'stellen', ru:'стоять / ставить',
    exWo:'Die Vase steht auf dem Tisch.', exWh:'Ich stelle die Vase auf den Tisch.',
    ruWo:'Ваза стоит на столе.', ruWh:'Я ставлю вазу на стол.', ic:'🏺' },
  { wo:'liegen', wh:'legen',  ru:'лежать / класть',
    exWo:'Das Buch liegt auf dem Bett.', exWh:'Ich lege das Buch auf das Bett.',
    ruWo:'Книга лежит на кровати.', ruWh:'Я кладу книгу на кровать.', ic:'📕' },
  { wo:'hängen', wh:'hängen', ru:'висеть / вешать',
    exWo:'Das Bild hängt an der Wand.', exWh:'Ich hänge das Bild an die Wand.',
    ruWo:'Картина висит на стене.', ruWh:'Я вешаю картину на стену.', ic:'🖼️' },
  { wo:'sitzen', wh:'setzen', ru:'сидеть / сажать',
    exWo:'Die Katze sitzt auf dem Stuhl.', exWh:'Ich setze die Katze auf den Stuhl.',
    ruWo:'Кошка сидит на стуле.', ruWh:'Я сажаю кошку на стул.', ic:'🐈' }
];

/* ═══════ ДИАЛОГ: ПРОСМОТР КВАРТИРЫ ═══════ */
const DIALOG = [
  ['a','Maklerin','Kommen Sie rein. Das ist der Flur.','Проходите. Это прихожая.'],
  ['b','Sie',     'Schön hell hier. Wie groß ist die Wohnung?','Здесь красиво и светло. Какая площадь?'],
  ['a','Maklerin','58 Quadratmeter, zwei Zimmer.','58 квадратных метров, две комнаты.'],
  ['b','Sie',     'Und gibt es einen Balkon?','А балкон есть?'],
  ['a','Maklerin','Ja, der Balkon geht nach Süden.','Да, балкон выходит на юг.'],
  ['b','Sie',     'In welchem Stock sind wir?','На каком мы этаже?'],
  ['a','Maklerin','Im dritten. Leider ohne Aufzug.','На третьем. К сожалению, без лифта.'],
  ['b','Sie',     'Wie hoch ist die Miete?','Сколько стоит аренда?'],
  ['a','Maklerin','800 Euro warm, inklusive Heizung.','800 евро с коммуналкой, отопление включено.'],
  ['b','Sie',     'Sehr gemütlich. Ich melde mich morgen.','Очень уютно. Я свяжусь с вами завтра.']
];

/* ═══════ ТЕСТ ═══════ */
const QUIZ = [
  { q:'Die Katze liegt ___ Sofa.', opts:['auf dem','auf das','auf der'], a:0,
    hint:'Wo? — состояние, без движения → Dativ. das Sofa → dem Sofa.' },
  { q:'Die Katze springt ___ Sofa.', opts:['auf dem','auf das','auf den'], a:1,
    hint:'Wohin? — движение к цели → Akkusativ. Средний род в Akkusativ не меняется: das Sofa.' },
  { q:'Ich hänge das Bild ___ Wand.', opts:['an der','an die','an das'], a:1,
    hint:'hängen (вешать) = движение → Akkusativ. die Wand → an die Wand.' },
  { q:'Das Bild hängt ___ Wand.', opts:['an der','an die','am'], a:0,
    hint:'hängen (висеть) = состояние → Dativ. die Wand → an der Wand.' },
  { q:'in + dem =', opts:['ins','im','am'], a:1,
    hint:'in dem → im. А in das → ins. Слияния обязательны в живой речи.' },
  { q:'Ich gehe ___ Küche.', opts:['in der','in die','im'], a:1,
    hint:'gehen = движение → Akkusativ. die Küche → in die Küche.' },
  { q:'___ Wohnung', opts:['der','die','das'], a:1,
    hint:'die Wohnung. Все существительные с суффиксом -ung — женского рода, без исключений.' },
  { q:'Я дома:', opts:['Ich bin nach Hause.','Ich bin zu Hause.','Ich bin im Hause.'], a:1,
    hint:'zu Hause — состояние (я дома). nach Hause — направление (домой).' },
  { q:'«Есть балкон» —', opts:['Es gibt ein Balkon.','Es gibt einen Balkon.','Es ist ein Balkon.'], a:1,
    hint:'es gibt всегда требует Akkusativ. der Balkon → einen Balkon.' },
  { q:'Der Staubsauger steht ___ Abstellraum.', opts:['im','ins','in den'], a:0,
    hint:'stehen = состояние → Dativ. der Abstellraum → in dem = im.' }
];
