const cards=[{"id":"city","title":"Карта района","sub":"Как связаны семь городских служб","desc":"Семь точек ведут к отдельным примерам. Выберите здание, улицу или двор, чтобы увидеть оборудование и подземные сети в разрезе.","img":"media/city.webp?v=9f581e2841","info":{"title":"Как читать карту","lead":"Выберите одну из семи точек. В разрезах видно, что происходит внутри зданий и под улицами. Каждый пример можно открыть отдельно и отправить по ссылке.","stats":[["7","направлений"],["6","перекрёстков"],["6,6 м","ширина проезда"]],"blocks":[["Планировка района","Три продольные улицы и две поперечные образуют шесть перекрёстков. К контейнерам ведёт пониженный съезд. От площадки до ближайшего жилого фасада больше 20 м.",[["Площадки ТКО · Роспотребнадзор","https://zpp.rospotrebnadzor.ru/news/regional/483624"]]],["Как устроены переходы","В районе семь размеченных переходов. У каждого есть понижение бордюра с обеих сторон. Мы проверили, что на пути через улицу и на подходах нет автомобилей, опор и деревьев.",[["ГОСТ Р 52289 · переходы","https://meganorm.ru/mega_doc/dop_norm_update_01012026/0/sp_37_13330_2012_svod_pravil_promyshlennyy_transport/0/gost_r_52289-2019_natsionalnyy_standart_rossiyskoy.html"],["СП 59 · пп. 5.4.2–5.4.7","https://dostupsreda.ru/media/files/standard/%D0%A1%D0%9F_59.13330.2020.pdf#page=19"]]],["Что меняется при приближении","На карте показан шкафной газорегуляторный пункт. Ролик показывает другой вариант — оборудование в отдельном блоке. Разрезы разных систем находятся на отдельных улицах. Их нельзя накладывать друг на друга для поиска пересечений.",[["Шкафной пункт в Ленобласти","https://gazprom-lenobl.ru/2023/v-leningradskoj-oblasti-postroen-gazoprovod-k-dvum-poselkam-vyborgskogo-rajona/"],["СП 42 · планировка","https://www.frcds.ru/wp-content/uploads/2026/10/SP-42.13330.2026.pdf#page=41"]]]],"limit":"Район вымышлен. Для наглядности часть стен и грунта скрыта. Реальные расстояния проверяют по съёмке, границам участков и условиям конкретного объекта."},"angles":{"city":"Общий вид","cityplan":"План сверху"}},{"id":"heat","title":"Теплоснабжение","sub":"От теплового пункта к дому и обратно","desc":"В действующем квартальном пункте вода второго контура нагревается и по одной трубе идёт к дому. По другой она возвращается. В модели проверяем, выдержит ли сеть нагрузку ещё одного здания.","img":"../heat/media/quarter.webp?v=40eaa637b1","film":"https://moss-sys.github.io/logo/heat/","info":{"title":"Два контура отопления","lead":"Городская сеть передаёт тепло через пластины теплообменника. Вода в радиаторах и вода городской сети остаются в разных контурах.","stats":[["2","контура"],["26,02 м","между фасадами"],["2,2 ‰","уклон участков"]],"blocks":[["Как циркулирует вода","Насос на обратной линии поддерживает циркуляцию во втором контуре. Подача к дому и возврат идут одновременно. Подсветка показывает их по очереди, чтобы можно было проследить оба пути.",[["СП 510 · тепловые пункты","https://meganorm.ru/mega_doc/norm_update_01062026/metodika/0/sp_510_1325800_2022_svod_pravil_teplovye_punkty_i_sistemy.html"],["ЦТП на улице Тамбасова","https://www.logika-consortium.ru/engineering/experience/rekonstruktsiya-tstp-2/"]]],["Что проверяют перед подключением","На плане новый дом добавляют в модель действующей сети с квартальным тепловым пунктом. Проверяют нагрузку источника, расходы и разность давлений у нового дома и соседей. Схему присоединения новостройки выбирают отдельно.",[["СП 124 · тепловые сети","https://meganorm.ru/mega_doc/dop_fire/postanovlenie_arbitrazhnogo_suda_severo-zapadnogo_okruga_ot_211/0/sp_124_13330_2012_svod_pravil_teplovye_seti.html"],["Расчёт режимов в ZuluThermo","https://www.politerm.ru/products/thermo/zuluthermo/"]]]],"limit":"Показана одна ветвь. Часть арматуры, дренажи и компенсация температурного расширения скрыты. Расстановка оборудования условная."},"pin":[1170,878],"xy":[1125.94,774.09],"view":"quarter","angles":{"heat":"Днём","heatpm":"Вечером","heatstation":"Тепловой пункт","heatinlet":"Ввод в дом","heatfacade":"Фасад"},"duration":47,"video":"../heat/media/heat.mp4?v=2a9de66e8d","cues":[[0,"В теплообменнике вода городской сети нагревает воду квартального контура."],[6,"Нагретая вода идёт под улицей к узлу ввода в подвале дома."],[12.75,"Радиатор отдаёт тепло воздуху и поверхностям комнаты."],[18.75,"Вода возвращается в тепловой пункт. Насос поддерживает циркуляцию."],[24.75,"Учитываем нагрузку нового дома и проверяем расход и напор."],[30,"Сравниваем варианты подключения. Где придётся обновить сеть?"],[36,"Сравниваем варианты и отмечаем, какие участки сети нужно обновить."]],"result":{"work":["Определяем нагрузку нового дома","Проверяем расход и напор в сети","Сравниваем варианты подключения"],"text":"Схема подключения и перечень работ на сети"}},{"id":"water","title":"Водоснабжение","sub":"Хватит ли напора на верхнем этаже","desc":"Насосная станция повышает давление. Под тротуаром от сети отходит ввод в дом. В подвале вода проходит через фильтр и счётчик.","img":"media/water.webp?v=51b5b009bb","film":"https://moss-sys.github.io/logo/water/","info":{"title":"Напор на пятом этаже","lead":"Насосная станция повышает давление в сети. Часть потока уходит в дом. На вводе сначала стоит фильтр, за ним счётчик. Обводная линия в обычном режиме закрыта.","stats":[["14 м","подъём до крана"],["18 м","у крана в пик, А"],["23 м","у крана в пик, Б"]],"blocks":[["Откуда берутся цифры","Для примера принимаем цель 20 м водяного столба у крана. Напор на вводе приведён к полу первого этажа. На подъём до крана уходит около 14 м, ещё 3 м в пиковый час теряются в трубах и оборудовании дома.",[["СП 30 · пп. 8.21, 12.4 и 12.10","https://meganorm.ru/mega_doc/norm_update_29032025/pravila/0/sp_30_13330_2020_svod_pravil_vnutrenniy_vodoprovod_i.html"]]],["Как сравнивают подключения","При подключении в точке А у крана останется 35 − 14 − 3 = 18 м. В точке Б получим 40 − 14 − 3 = 23 м. Проверяем ещё и соседние дома, где при перераспределении расхода может упасть давление.",[["Схема Нового Девяткино","https://www.novoedevyatkino.ru/2024/%D0%BA%D0%BE%D0%BC%D0%BC%D1%83%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B5%20%D1%85%D0%BE%D0%B7%D1%8F%D0%B9%D1%81%D1%82%D0%B2%D0%BE/%D0%A1%D1%85%D0%B5%D0%BC%D0%B0%20%D0%B2%D0%BE%D0%B4%D0%BE%D1%81%D0%BD%D0%B0%D0%B1%D0%B6%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%B8%20%D0%B2%D0%BE%D0%B4%D0%BE%D0%BE%D1%82%D0%B2%D0%B5%D0%B4%D0%B5%D0%BD%D0%B8%D1%8F.pdf#page=21"],["Проверочный расчёт в ZuluHydro","https://www.politerm.ru/products/hydro/zuluhydro/pover_hydro/"]]]],"limit":"Напоры и потери заданы для примера. На объекте их определяют для разных режимов сети. Открытый кран показывает путь воды, силу струи по кадру не измеряют."},"pin":[722,831],"xy":[796.03,889.9],"view":"quarter","angles":{"water":"Днём","waterpm":"Вечером","waterstation":"Станция","waterpump":"Насосы","waterwell":"Камера","waterinlet":"Узел учёта","watertap":"Кран"},"duration":47,"video":"../water/media/water.mp4?v=fc82d173e8","cues":[[0,"Насосы повышают давление воды из городской сети."],[5,"Из напорного коллектора вода идёт в сеть. Проследим одну ветвь до дома."],[11.75,"Часть воды идёт дальше по сети, часть поступает в дом."],[17.25,"Фильтр задерживает частицы. Счётчик измеряет объём воды."],[22.75,"Вода поднимается к крану. Хватит ли напора в час пик?"],[28.75,"В час пик в варианте А не хватает 2 м напора. В варианте Б запас составляет 3 м."],[36,"Сравниваем напор в час пик. В этом примере подходит точка Б."]],"result":{"work":["Рассчитываем расход воды в час пик","Проверяем напор на верхнем этаже","Сравниваем точки подключения"],"text":"Расчёт напора и выбор точки подключения"}},{"id":"sewer","title":"Водоотведение","sub":"Как работает самотечный коллектор","desc":"Бытовые стоки самотёком уходят по наклонной трубе от здания к коллектору. Смотровые колодцы дают доступ к подземной сети.","img":"media/sewer.webp?v=99403290ab","info":{"title":"Самотёк к коллектору","lead":"Бытовые стоки поступают из дома в дворовую сеть, затем в городской коллектор. На этом участке уклон дна трубы направляет воду к очистным сооружениям.","stats":[["20 ‰","дворовая ветвь"],["3 ‰","коллектор"],["1,2 м","диаметр коллектора"]],"blocks":[["Как соединяются трубы","От стены дома до первого колодца 5,27 м. За это расстояние дно трубы понижается на 10,54 см. В следующей камере трубы диаметром 200 и 1 200 мм соединены по верху. Из дворовой ветви в коллектор свободно падает поток с расчётным расходом 16,7 л/с.",[["СП 32 · разделы 6.2 и 6.3","https://meganorm.ru/mega_doc/norm_update_01032026/pravila/0/sp_32_13330_2018_svod_pravil_kanalizatsiya_naruzhnye_seti_i.html"]]],["Почему глубина растёт на 96 мм","В конце ролика учитываем застройку всего района. Суммарный расход в коллекторе растёт с 925 до 1 214 л/с. При равномерном течении глубина увеличивается с 552 до 648 мм. До принятого уровня 840 мм остаётся 192 мм.",[["Расчёт равномерного течения · EPA","https://www.epa.gov/system/files/documents/2022-04/swmm-users-manual-version-5.2.pdf#page=57"],["Коллектор на Петровском острове","https://www.gov.spb.ru/press/government/260546/"]]]],"limit":"Бирюзовым выделены бытовые стоки. Отметка 70 % относится к глубине потока в долях диаметра. Перед подключением проверяют подпор и состояние сети ниже по течению."},"pin":[781,570],"xy":[816.72,637.79],"angles":{"sewer":"Общий вид","sewerwell":"Колодец"},"duration":49,"video":"media/sewer.mp4?v=a40825b377","cues":[[0,"Бытовые стоки идут от дома к городскому коллектору."],[5,"От дома до первого колодца 5,27 м."],[9.333333333,"На каждом метре труба понижается на 20 мм. Стоки идут самотёком."],[15.083333333,"Боковой поток попадает в коллектор."],[20.083333333,"Уклон дна коллектора составляет 3 мм на метр."],[25.083333333,"После застройки района расход вырастет с 925 до 1 214 л/с. Глубина увеличится на 96 мм."],[32,"До отметки 70 % остаётся 192 мм. Дальше проверяют сеть до очистных."],[38,"Показываем, как застройка повлияет на наполнение коллектора."]],"result":{"work":["Проверяем отметки и уклоны труб","Учитываем стоки от новых домов","Проверяем наполнение коллектора"],"text":"Профиль сети и расчёт наполнения коллектора"}},{"id":"rain","title":"Ливневая канализация","sub":"Куда уходит дождь с улицы и крыши","desc":"Решётка стоит за переходом. Вода течёт по краю «зебры». На разрезе видно, куда уходит вода с улицы и крыши. На плане показано, как перехватить её раньше.","img":"media/rain.webp?v=12e779fb80","info":{"title":"Дождь у пешеходного перехода","lead":"Во время дождя вода идёт вдоль правого бордюра. На этом участке первая решётка стоит уже за переходом. Даже при исправной решётке вода успевает затечь на край «зебры».","stats":[["25 ‰","поперёк улицы"],["9 ‰","вдоль лотка"],["20 ‰","от камеры к колодцу"]],"blocks":[["Куда уходит дождь","Через решётку вода попадает в дождеприёмник. В этом примере сюда же отведена вода из наружной трубы с крыши пятиэтажного дома. Дальше сток идёт через смотровой колодец в отдельную дождевую сеть.",[["СП 32 · пп. 6.5.1–6.5.4","https://meganorm.ru/mega_doc/norm_update_01032026/pravila/0/sp_32_13330_2018_svod_pravil_kanalizatsiya_naruzhnye_seti_i.html"],["СП 54 · п. 5.20","https://www.sdsvoi.ru/u/docs/Normativnaya_baza/SP_54_13330_2022.pdf#page=14"]]],["Переход и тротуары","Вдоль улицы переход занимает 4 м. Шесть белых полос шириной по 40 см идут параллельно оси дороги. Между полосами и у обоих бордюров оставлено по 60 см. Рёбра тактильной плитки направлены к противоположному тротуару.",[["ГОСТ Р 51256 · 1.14.1","https://www.mos.ru/upload/documents/files/1106/GOSTR51256-2018TehnicheskiesredstvaorganizaciidorojnogodvijeniyaR_.pdf#page=19"],["ГОСТ Р 52289 · п. 6.2.17","https://meganorm.ru/mega_doc/dop_norm_update_01012026/0/sp_37_13330_2012_svod_pravil_promyshlennyy_transport/0/gost_r_52289-2019_natsionalnyy_standart_rossiyskoy.html"],["ГОСТ Р 52875 · тактильные указатели","https://aibukva.ru/docs/standart-gost-r-52875-2025"]]],["Как защитить переход","Нужен приём воды перед переходом со стороны притока. Инженеры проверяют расположение второй решётки, уклон лотка и ширину потока. Оценивают, сколько воды пройдёт мимо решётки и сможет ли сеть принять остальное.",[["Расчёт стока в лотке · HEC-22","https://highways.dot.gov/media/211721#page=79"],["СП 59 · пешеходные пути","https://dostupsreda.ru/media/files/standard/%D0%A1%D0%9F_59.13330.2020.pdf#page=19"]]]],"limit":"В примере через решётку поступает около 5 л/с с улицы. Ещё 7,7 л/с даёт крыша. Чтобы выбрать решётку и место её установки, нужны данные о дожде, рельефе и площади водосбора."},"pin":[1306,342],"xy":[1319.76,422.26],"angles":{"dry":"До дождя","rain":"Во время дождя","crosswalk":"Переход сверху"},"duration":49,"video":"media/rain.mp4?v=25da35ba9d","cues":[[0,"Поперечный уклон направляет воду к лотку у правого бордюра."],[6,"Решётка стоит уже за переходом. До неё вода течёт по краю «зебры»."],[15,"Вода с крыши спускается по стояку и под тротуаром идёт в ту же камеру."],[23,"Через смотровой колодец вода уходит в отдельный дождевой коллектор."],[30,"Перехватить воду нужно до перехода. Проверяем решётку, уклон и нагрузку на сеть."],[38,"Показываем, где перехватить воду перед переходом и куда её отвести."]],"result":{"work":["Считаем сток с улицы и крыши","Определяем путь воды по улице","Подбираем место для дождеприёмника"],"text":"Схема отвода воды и расчёт нагрузки на сеть"}},{"id":"gas","title":"Газоснабжение","sub":"От регуляторного пункта до котельной","desc":"Газорегуляторный пункт поддерживает нужное давление. В разрезе показан участок газопровода между ним и котельной.","img":"media/gas.webp?v=aee58ae3f1","info":{"title":"От регулятора к котельной","lead":"Регулятор снижает давление и поддерживает его после пункта при изменении расхода. Под землёй газ идёт к котельной, затем по наружному участку входит в здание.","stats":[["2","линии регулирования"],["1,56 м","до верха футляра"],["2,62 м","вынос за бордюр"]],"blocks":[["Зачем нужен футляр","В этом варианте перехода под дорогой рабочая труба проходит внутри защитного футляра. Его линия продолжается за бордюр. Конструкцию перехода выбирают по категории дороги, условиям площадки и способу прокладки.",[["СП 62 · разделы 5.5 и 6.2","https://e-ecolog.ru/docs/JWHvb7kMm35ak9PqvSrXM/full"],["Блочный пункт · Газпроммаш","https://www.gazprommash.ru/production/catalog/GRPB/"]]],["Что изменит второй потребитель","Вторая очередь увеличит расход на общем участке. Для проверки нужны входное давление, часовые расходы, диаметр и длина линии, характеристики регулятора и требования обоих потребителей.",[["Объект газораспределения в Ленобласти","https://gazprom-lenobl.ru/2023/v-leningradskoj-oblasti-postroen-gazoprovod-k-dvum-poselkam-vyborgskogo-rajona/"]]]],"limit":"Размеры относятся к макету. Пламя, рабочие давления и операции переключения не показаны. Линия к соседнему участку обозначает вариант для расчёта."},"pin":[1651,650],"xy":[1582.3,557.14],"angles":{"gas":"Общий вид","gasstation":"Регулятор","gasroad":"Под улицей","gasinlet":"Котельная"},"short":"media/gas-short.mp4?v=0974280a69","shortDuration":18,"duration":45,"video":"media/gas.mp4?v=51a77199ed","cues":[[0,"Регулятор снижает давление газа и поддерживает его на нужном уровне."],[6,"Под улицей газопровод проходит в защитном футляре."],[13.5,"У котельной газопровод выходит из земли и проходит через стену к котлам."],[21,"На схеме виден путь от регулятора под улицей к котельной."],[27,"Добавляем ветвь к соседнему участку. Хватит ли пропускной способности общей линии?"],[34,"Проверяем, хватит ли пропускной способности для обеих очередей."]],"result":{"work":["Определяем расход газа в котельной","Проверяем давление после регулятора","Моделируем подключение второй очереди"],"text":"Расчёт пропускной способности газопровода"}},{"id":"power","title":"Электроснабжение и освещение","sub":"Как загораются фонари и окна","desc":"От подстанции идут отдельные линии к дому и шкафу наружного освещения. Вечером фонари освещают тротуар и проезжую часть.","img":"media/power.webp?v=0e154c30a6","info":{"title":"Две линии от подстанции","lead":"Одна линия питает вводное устройство дома. Другая идёт к шкафу наружного освещения. Включение фонарей и свет в квартирах не зависят друг от друга.","stats":[["3 × 80 Вт","светильники"],["0,24 кВт","мощность группы"],["15,6 м","шаг опор"]],"blocks":[["Как проходят кабели","Под дорогой показана линия дома в защитной трубе. До верха трубы около 1,53 м. Кабель к шкафу остаётся на стороне подстанции. От защитной трубы дома до фундамента первой опоры по горизонтали около 1,19 м.",[["ПУЭ · п. 2.3.97","https://samelectrik.ru/wp-content/uploads/2019/01/pue-2-3.pdf#page=20"],["СП 42 · таблица Д.1","https://www.frcds.ru/wp-content/uploads/2026/10/SP-42.13330.2026.pdf#page=152"]]],["Что проверяют по опорам","Каждую точку на плане связывают с конкретным светильником в перечне. Для трёх светильников получается 240 Вт. Потери в кабеле и собственные нужды шкафа в эту сумму не входят.",[["Шкафы управления освещением","https://pkp-energoplast.ru/catalog/shkafyi-upravleniya-naruzhnyim-osveshheniem/"]]]],"limit":"Стрелки показывают трассы. По яркости картинки нельзя судить об освещённости дороги. Для неё нужен отдельный светотехнический расчёт. Защита и резервирование показаны не полностью."},"pin":[1151,467],"xy":[1156.7,541.57],"angles":{"power":"Линии","off":"Сумерки","on":"Свет включён","powerstation":"Подстанция","powerbox":"Шкаф","powerpole":"Опоры","powerroad":"Улица"},"duration":43,"video":"media/power.mp4?v=1907998d43","cues":[[0,"От подстанции идут отдельные линии к дому и к шкафу освещения."],[6,"Под дорогой кабель идёт в защитной трубе к распределительному щиту дома."],[12,"Шкаф питает светильники на трёх опорах."],[18,"Три фонаря включаются вместе. В квартирах свет загорается независимо."],[25,"На трёх опорах по одному светильнику мощностью 80 Вт. Вместе это 0,24 кВт."],[32,"Для каждой опоры указываем светильник и рассчитываем мощность группы."]],"result":{"work":["Проверяем линии дома и освещения","Сверяем опоры с планом улицы","Считаем мощность светильников"],"text":"Схема питания и ведомость светильников"}},{"id":"waste","title":"Обращение с ТКО","sub":"Как измеряют количество отходов","desc":"На площадке учитывают объём отходов и их массу без тары. Для оценки сезонных изменений замеры повторяют в разное время года.","img":"media/waste.webp?v=fbc23b7064","info":{"title":"Как измеряют отходы","lead":"На площадке отдельно определяют объём отходов и их массу. Уровень в баке переводят в объём с учётом формы контейнера.","stats":[["0,78 м³","объём отходов"],["110 кг","масса тары"],["74 кг","масса отходов"]],"blocks":[["Один и тот же контейнер","До выгрузки бак весит 184 кг, после — 110 кг. При одинаковом учёте строп разность составляет 74 кг. Манипулятор используется для взвешивания, а после снятия строп бак опорожняет штатный загрузчик.",[["Пример машины с манипулятором","https://kommash.by/katalog-avto/musorovozy/musorovozy-s-kmu/ko-427b-32"],["Сезонные замеры в Кировской области","https://www.gtrk-vyatka.ru/vesti/communal/123940-v-kirovskoj-oblasti-prodolzhajutsja-sezonnye-zamery-obemov-tko.html"]]],["Пять площадок и четыре сезона","В примере на пяти площадках у жилых домов отходы измеряют семь дней подряд в каждом сезоне. При ежедневном вывозе учитывают все контейнеры. Для каждой площадки итоги недели делят на семь и на число жителей. Затем усредняют показатели пяти площадок.",[["Правила № 1390, пп. 14–15, 24, 27–28","https://www.kontur-extern.ru/info/normativ/document/1/508708-postanovlenie-pravitelstva-rf-ot-26-08-2023-n-1390"]]],["Пример расчёта на жителя","Зимой за сутки получается 0,82 кг и 6,0 л, весной — 0,94 кг и 6,2 л, летом — 1,02 кг и 6,6 л, осенью — 0,88 кг и 6,4 л. Суточные значения умножают на число дней в сезоне и складывают.",[["Формулы для массы и объёма, п. 25","https://bukva.ai/docs/postanovlenie-1390-2023"]]],["Годовой итог","Масса за год составляет 0,82 × 90 + 0,94 × 92 + 1,02 × 92 + 0,88 × 91 = 334,2 кг. Объём считают отдельно. Получается 6,0 × 90 + 6,2 × 92 + 6,6 × 92 + 6,4 × 91 = 2 300 л, или 2,30 м³.",[["Постановление № 1390, текст с формулами · PDF","https://sahufa.ru/wp-content/uploads/2023/12/Postanovlenie-Pravitelstva-RF-ot-26.08.2023-N-1390-O-poryadke-opredeleniya-normativov-nakopleniya.pdf#page=8"]]]],"limit":"Условный пример для многоквартирных домов. В нём нет отдельного замера крупногабаритных отходов. Норматив для конкретного региона устанавливает уполномоченный орган. При настоящих измерениях ведут непрерывную видеозапись с устными комментариями. Крепление и порядок работы с краном определяют по документации на оборудование."},"pin":[1612,356],"xy":[1547.04,423.27],"angles":{"waste":"Площадка","wastebins":"Секции","wastescale":"Весы"},"duration":54,"video":"media/waste.mp4?v=5673e9223b","cues":[[0,"Сколько отходов в контейнере № 03?"],[5,"По форме бака и уровню заполнения определяем объём отходов. Здесь 0,78 м³."],[11,"Крановые весы показывают 184 кг вместе с тарой."],[19,"Снимаем стропы. Загрузчик опорожняет бак."],[24,"Пустой бак весит 110 кг. На отходы приходится 184 − 110 = 74 кг."],[32,"Каждый сезон замеры идут минимум семь дней подряд."],[37,"В примере на жителя за год приходится 334,2 кг и 2,30 м³."],[43,"Передаём ведомости замеров и расчёт годового норматива на жителя."]],"result":{"work":["Измеряем массу и объём отходов","Сводим данные за четыре сезона","Рассчитываем норматив на жителя"],"text":"Ведомости замеров и расчёт годового норматива"}},{"id":"dry","title":"До дождя","sub":"Сухая улица","desc":"Вода с перекрёстка и кровли уходит в отдельную дождевую сеть. Сравните с кадром во время ливня.","img":"media/dry.webp?v=4899c007ad","parent":"rain"},{"id":"off","title":"До включения фонарей","sub":"Улица в сумерках","desc":"Освещение улицы и квартир включается независимо. Сравните тот же ракурс после включения света.","img":"media/off.webp?v=03fdd051f8","parent":"power"},{"id":"on","title":"После включения фонарей","sub":"Улица после включения света","desc":"Освещаются проезжая часть и тротуары. В окнах домов свет загорается в разное время.","img":"media/on.webp?v=50fbb26059","parent":"power"},{"id":"heatpm","title":"Теплоснабжение вечером","sub":"Тепловой пункт и дом","desc":"Тот же фрагмент сети в сумерках.","img":"../heat/media/evening.webp?v=36ba70e732","parent":"heat","view":"evening"},{"id":"waterpm","title":"Водоснабжение вечером","sub":"Насосная и дом","desc":"Тот же квартал в сумерках. Под улицей видны участок распределительной сети, ввод в дом и камера.","img":"media/waterpm.webp?v=9467a4f903","parent":"water","view":"evening"},{"id":"crosswalk","title":"Переход сверху","sub":"Зебра и расположение решётки","desc":"По обеим сторонам перехода есть съезды с тактильной полосой. Справа внизу видна решётка. Вода течёт к ней вдоль бордюра сверху вниз и пересекает путь пешеходов.","img":"media/crosswalk.webp?v=f3e99aebf4","parent":"rain"},{"id":"cityplan","title":"Улицы сверху","sub":"Расположение переходов","desc":"Три продольные улицы и две поперечные. На семи переходах видно, где понижается бордюр и как проложены подходы от тротуаров. Увеличьте план, чтобы рассмотреть разметку.","img":"media/cityplan.webp?v=76b91ef6bf","parent":"city"},{"id":"gasstation","title":"Газорегуляторный пункт","sub":"Две линии редуцирования","desc":"Внутри модуля видны две линии с регуляторами и манометрами. Здесь давление газа снижается до уровня, необходимого котельной.","img":"media/gasstation.webp?v=6b97bee308","parent":"gas"},{"id":"gasroad","title":"Газопровод под улицей","sub":"Защитный футляр в разрезе","desc":"На переходе под дорогой газопровод проходит внутри защитного футляра. Часть его стенки убрана, чтобы была видна труба.","img":"media/gasroad.webp?v=ca81d0a4f2","parent":"gas"},{"id":"gasinlet","title":"Ввод в котельную","sub":"Участок у наружной стены","desc":"У котельной труба выходит из земли, поднимается по фасаду и проходит сквозь стену в помещение с котлами.","img":"media/gasinlet.webp?v=41d2346bbd","parent":"gas"},{"id":"sewerwell","title":"Соединение с коллектором","sub":"Внутри смотрового колодца","desc":"Из трубы меньшего диаметра стоки поступают в коллектор. На разрезе видно, что над потоком остаётся свободное пространство.","img":"media/sewerwell.webp?v=c1134cac6a","parent":"sewer"},{"id":"wastebins","title":"Секции контейнерной площадки","sub":"Один контейнер в двух замерах","desc":"Место № 03 пустует. Бак с этой же меткой выкатили к машине. Его взвешивают с отходами, а затем пустым. Разница двух показаний даёт массу отходов.","img":"media/wastebins.webp?v=8c590579ba","parent":"waste"},{"id":"wastescale","title":"Весы для взвешивания контейнера","sub":"Крановые весы над стропами","desc":"Весы показывают массу подвешенного груза. Чтобы определить массу отходов, учитывают тару и подвесную оснастку.","img":"media/wastescale.webp?v=a6217cdac8","parent":"waste"},{"id":"powerstation","title":"Трансформаторная подстанция","sub":"Оборудование за фасадом","desc":"Слева виден трансформатор, справа — распределительные шкафы. Кабели к дому и к уличному освещению проложены отдельно.","img":"media/powerstation.webp?v=aef298cc4c","parent":"power"},{"id":"powerbox","title":"Шкаф наружного освещения","sub":"Отдельная линия до первой опоры","desc":"От подстанции линия идёт к шкафу наружного освещения. От него получают питание светильники вдоль улицы.","img":"media/powerbox.webp?v=610e086eb7","parent":"power"},{"id":"powerpole","title":"Опоры вдоль проезда","sub":"Светильники над улицей","desc":"На общем плане можно сопоставить положение опор, направление светильников и освещённые участки улицы.","img":"media/powerpole.webp?v=aed9ed51ba","parent":"power"},{"id":"powerroad","title":"Свет на улице","sub":"Тротуар и проезжая часть","desc":"Фонари освещают тротуар и дорогу. В окнах жилого дома свет появляется независимо от уличного освещения.","img":"media/powerroad.webp?v=1d723fe3d2","parent":"power"},{"id":"heatstation","title":"Тепловой пункт","sub":"Теплообменник и насосы","desc":"В теплообменнике тепло от воды городской сети передаётся воде в контуре квартала. Потоки разделены металлическими пластинами.","img":"../heat/media/station.webp?v=0de316409b","parent":"heat","view":"station"},{"id":"heatinlet","title":"Тепловой ввод в дом","sub":"Трубопроводы в подвале","desc":"Две трубы связывают дом с тепловым пунктом. По одной поступает нагретая вода, по другой остывшая вода возвращается обратно.","img":"../heat/media/inlet.webp?v=0ec97536d0","parent":"heat","view":"inlet"},{"id":"heatfacade","title":"Фасад жилого дома","sub":"Вечерние окна крупным планом","desc":"Квартиры в вечернем свете. Видны рамы, откосы и отражения в стёклах.","img":"../heat/media/facade.webp?v=f765ea2989","parent":"heat","view":"facade"},{"id":"waterstation","title":"Насосная станция","sub":"Подача воды в квартал","desc":"В машинном зале установлены четыре вертикальных насоса. Под разрезом фасада видны напорные линии.","img":"media/waterstation.webp?v=9c037f9c71","parent":"water","view":"station"},{"id":"waterpump","title":"Насосы и коллекторы","sub":"Крупный план машинного зала","desc":"Насосы повышают давление воды из городской сети. В машинном зале видны общий напорный коллектор и манометры.","img":"media/waterpump.webp?v=caec0c20d0","parent":"water","view":"pump"},{"id":"waterwell","title":"Водопроводная камера","sub":"Ответвление от распределительной сети","desc":"От тройника в камере одна ветвь водопровода идёт к дому. Вторая продолжает трассу под улицей.","img":"media/waterwell.webp?v=b26df79933","parent":"water","view":"well"},{"id":"waterinlet","title":"Водомерный узел","sub":"Фильтр и счётчик воды","desc":"На вводе в дом вода проходит через фильтр и счётчик. Выше расположена обводная линия, которая при обычной работе закрыта.","img":"media/waterinlet.webp?v=cd1365df11","parent":"water","view":"inlet"},{"id":"watertap","title":"Вода в квартире","sub":"Кран на верхнем этаже","desc":"Вода поднимается по стояку на пятый этаж. При большом расходе в квартале важно проверить, хватит ли здесь напора.","img":"media/watertap.webp?v=71b033d72c","parent":"water","view":"tap"}];
(()=>{
'use strict';
const q=s=>document.querySelector(s),qq=s=>Array.from(document.querySelectorAll(s));
const el=(tag,cls)=>Object.assign(document.createElement(tag),cls?{className:cls}:{});
const ico=(id)=>'<svg class="icon" aria-hidden="true"><use href="#'+id+'"/></svg>';
const pic=(s)=>Object.assign(el('img'),{alt:s.title,decoding:'async',loading:'lazy',src:s.img});
const modal=(id)=>{const d=q(id);if(!d.open)d.showModal()};
const movie=q('#watch'),showPlayer=q('#player'),counter=cards.filter(s=>!s.parent).length;
const byName=id=>cards.findIndex(s=>s.id===id);
const parentOf=s=>s.parent?cards[byName(s.parent)]:s;
const board=q('#detail'), city=cards[0], activeList=['map','all','pair'];
let v='g1',mode='map',current=1,pair=[1,2],over=false;
function setMode(){
 mode=activeList.includes(location.hash.slice(1))?location.hash.slice(1):'map';
 for(const id of activeList){
  q('#'+id).hidden=mode!==id;
  const item=q('nav [data-mode="'+id+'"]');
  if(mode===id)item.setAttribute('aria-current','page');else item.removeAttribute('aria-current');
 }
 if(mode==='pair')paintPair();
 if(mode==='map')focusCard('heat');
 document.querySelectorAll('dialog[open]').forEach(x=>x.close());
 document.documentElement.scrollTop=0;document.body.scrollTop=0;
}
addEventListener('hashchange',fromLink);
for(const d of qq('dialog')){
 d.querySelector('[data-close]').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target!==d)return;const b=d.getBoundingClientRect();
   if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()});
}
function brand(id){
 if(!Identity.ids.includes(id))id='g1';
 v=id;q('#brand').innerHTML=Identity.logo(id,'dark');
 document.title='Инженерные системы города · '+Identity.variants[id].brand.name;
 q('#brand').setAttribute('aria-label',Identity.variants[id].brand.name+'. Сменить логотип');
 qq('[data-brand]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.brand===id)));
 for(const a of qq('[data-film]')){
  const linked=cards[+a.dataset.film];a.href=linked.redirect?linked.film+'?v='+v+(a.dataset.brief?'#short-':'#film-')+linked.id:linked.film+'?tab=film&v='+v;
 }
}
for(const id of Identity.ids){
 const btn=el('button');btn.dataset.brand=id;
 btn.innerHTML=Identity.logo(id,'dark')+'<small>'+Identity.variants[id].title+'</small>';
 btn.onclick=()=>{brand(id);q('#logos').close()};q('.brandList').append(btn);
}
q('#brand').onclick=q('#brandPick').onclick=()=>{modal('#logos');q('[data-brand][aria-pressed=true]').focus()};
q('.films').onclick=()=>modal('#movies');
q('#cityImage').src=city.img;
q('#mapPlan').onclick=()=>show(byName('cityplan'));
function focusCard(id){
 for(const pin of qq('[data-pin]'))pin.classList.toggle('live',pin.dataset.pin===id);
}
function marker(s,i){
 const [x,y]=s.pin, [a,b]=s.xy;
 const button=el('button','pin'+(x>1220||s.id==='power'?' left':''));
 button.dataset.pin=s.id;button.style.left=x/19.2+'%';button.style.top=y/10.8+'%';
 button.setAttribute('aria-label','Открыть. '+s.title);button.setAttribute('aria-haspopup','dialog');
 button.innerHTML=ico(s.id)+'<span class="bubble">'+s.title+ico('new')+'</span>';
 q('.leaders').insertAdjacentHTML('beforeend','<g data-pin="'+s.id+'"><line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'"/><circle cx="'+a+'" cy="'+b+'" r="4.3"/></g>');
 button.onfocus=button.onpointerenter=()=>focusCard(s.id);
 button.onclick=()=>show(i);
 q('#pins').append(button);
}
function entry(s,i){
 const button=el('button','card');button.setAttribute('aria-haspopup','dialog');
 button.dataset.scene=s.id;
 const figure=el('span','cardPic');figure.append(pic(s));
 const open=el('i');open.innerHTML=ico('new');figure.append(open);
 if(s.duration){
  const badge=el('span','clipTime');badge.title='Смотреть ролик';badge.innerHTML=ico('play')+Math.floor(s.duration/60)+':'+String(s.duration%60).padStart(2,'0');figure.append(badge);
 }
 const title=el('b');title.textContent=s.title;
 const desc=el('small');desc.textContent=s.sub;
 button.append(figure,title,desc);
 button.onclick=e=>{
  show(i);
  if(e.target.closest('.clipTime')){
   if(s.video)watch(true);
   else if(s.redirect)q('#more').click();
  }
 };
 return button;
}
for(const [i,s] of cards.entries()){
 if(s.parent)continue;
 if(i)marker(s,i);
 q('#grid').append(entry(s,i));
 if(!s.video&&!s.film)continue;
 for(const brief of (s.shortDuration?[false,true]:[false])){
  const a=el(s.video?'button':'a');
  const duration=brief?s.shortDuration:s.duration;
  if(brief)a.dataset.brief=s.id;
  if(s.video){
   if(!brief)a.dataset.watch=s.id;
   a.onclick=()=>{q('#movies').close();show(i);watch(true,brief)}
  }else{a.dataset.film=i;a.target='_blank';a.rel='noopener'}
  const span=el('span');
  span.innerHTML='<b>'+s.title+'</b><small>'+(brief?'Короткий обзор без подписей':s.sub)+'</small>';
  const still=brief?cards.find(t=>t.id===s.id+'station')||s:s;
  const thumb=pic(still);thumb.alt='';
  a.append(thumb,span);
  if(duration){
   const t=el('span','runtime');t.innerHTML=ico(s.video?'play':'new')+Math.floor(duration/60)+':'+String(duration%60).padStart(2,'0');a.append(t);
  }else a.insertAdjacentHTML('beforeend',ico(s.video?'play':'new'));
  q('#films').append(a);
 }
}
const online=/^https?:$/.test(location.protocol);
q('#filmsNote').textContent=cards.some(c=>c.video)?'Все ролики без звука. В полных версиях есть пояснения.':'Ролики откроются на сайте. Для просмотра нужен интернет.';
function zoom(flag,u=.5,w=.5){
 const photo=q('#photo');photo.classList.toggle('large',flag);
 const x=photo.clientWidth,y=photo.clientHeight;
 photo.scrollLeft=(photo.scrollWidth-x)*u;photo.scrollTop=(photo.scrollHeight-y)*w;
 const btn=q('#zoomBtn');btn.title=flag?'Показать целиком':'Увеличить';btn.setAttribute('aria-label',btn.title);
 btn.setAttribute('aria-pressed',String(flag));
}
let shortMode=false,portraitStep=-1;
const stageWords=q('#player .portrait-copy'),largeTitle=q('#player .portrait-title'),fullSteps=q('#player .portrait-steps');
for(const b of fullSteps.querySelectorAll('button'))b.onclick=()=>{
 const s=parentOf(cards[current]),pair=s.cues?.[portraitStep+Number(b.dataset.shift)];
 if(!pair||shortMode)return;
 movie.currentTime=pair[0];movie.play().catch(displayPlay);
};
const seek=q('#seek'),playKey=q('#playKey'),wide=q('#wide');
const stamp=x=>Number.isFinite(x)?Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0'):'–:––';
function syncText(){
 const s=showPlayer.hidden?cards[current]:parentOf(cards[current]);
 if(!s)return;
 const seq=s.cues||[],t=movie.currentTime||0;
 const chapter=(showPlayer.hidden||shortMode)?-1:seq.reduce((at,c,j)=>c[0]<=t+.012?j:at,-1);
 const text=chapter<0?s.desc:seq[chapter][1];
 const counterText=chapter<0?(shortMode?'Короткий обзор':''):chapter===seq.length-1?'Итоги работы':'Этап '+(chapter+1)+' из '+(seq.length-1);
 if(!showPlayer.hidden&&(s.title!==largeTitle.textContent||chapter!==portraitStep||!stageWords.firstChild.textContent)){
  portraitStep=chapter;
  largeTitle.textContent=s.title;
  const over=chapter>=0&&chapter===seq.length-1&&s.result;
  stageWords.firstChild.textContent=over?s.result.text:text;
  const list=stageWords.querySelector('ul');list.hidden=!over;
  list.replaceChildren();
  if(over)for(const line of s.result.work){const li=document.createElement('li');li.textContent=line;list.append(li)}
  stageWords.scrollTop=0;
  fullSteps.hidden=shortMode||chapter<0;
  fullSteps.firstElementChild.disabled=chapter<=0;
  fullSteps.lastElementChild.disabled=chapter===seq.length-1;
 }
 if(q('#description').textContent!==text)q('#description').textContent=text;
 if(q('#sort').textContent!==counterText)q('#sort').textContent=counterText;
}
function progress(){
 syncText();
 const duration=movie.duration;
 if(Number.isFinite(duration)&&duration>0)seek.max=String(duration);
 seek.value=String(movie.currentTime||0);q('#elapsed').textContent=stamp(movie.currentTime);
 q('#length').textContent=stamp(duration);
}
function displayPlay(){
 const on=!movie.paused&&!movie.ended;
 playKey.innerHTML=ico(on?'pause':'play');playKey.title=on?'Пауза':movie.ended?'Сначала':'Продолжить';playKey.setAttribute('aria-label',playKey.title)
}
function playback(){
 if(movie.paused||movie.ended){
  if(movie.ended)movie.currentTime=0;
  movie.play().catch(displayPlay);
 }else movie.pause();
}
for(const ev of ['timeupdate','durationchange','loadedmetadata','seeked'])movie.addEventListener(ev,progress);
for(const ev of ['play','pause','ended'])movie.addEventListener(ev,displayPlay);
movie.onclick=playKey.onclick=playback;
movie.onkeydown=e=>{
 if(e.code==='Space'||e.code==='Enter'){e.preventDefault();playback()}
 if(e.code==='ArrowRight'||e.code==='ArrowLeft'){
  e.preventDefault();movie.currentTime=Math.max(0,Math.min(movie.duration||0,movie.currentTime+(e.code==='ArrowRight'?3:-3)));
 }
};
const pace=q('#pace'),ending=q('#ending');
function speed(){movie.playbackRate=Number(pace.value)}
pace.addEventListener('change',speed);
movie.addEventListener('loadedmetadata',speed);
ending.addEventListener('click',()=>{
 const s=parentOf(cards[current]),last=s.cues?.at(-1)?.[0];
 if(shortMode||!s.video||!Number.isFinite(last))return;
 movie.currentTime=last;
 movie.play().catch(displayPlay);
});
seek.oninput=()=>{if(movie.readyState)movie.currentTime=Number(seek.value)};
function wideName(){
 const full=document.fullscreenElement||document.webkitFullscreenElement||showPlayer.classList.contains('inside-wide');
 wide.title=full?'Выйти из полноэкранного режима':'Во весь экран';
 wide.setAttribute('aria-label',wide.title);
}
function wideInside(on){
 showPlayer.classList.toggle('inside-wide',on);
 wideName();
 wide.focus({preventScroll:true});
}
wide.onclick=async()=>{
 if(showPlayer.classList.contains('inside-wide')){wideInside(false);return}
 try{
  if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
  else if(showPlayer.requestFullscreen||showPlayer.webkitRequestFullscreen)await (showPlayer.requestFullscreen||showPlayer.webkitRequestFullscreen).call(showPlayer);
  else wideInside(true);
 }catch{if(!document.fullscreenElement&&!document.webkitFullscreenElement)wideInside(true)}
};
board.addEventListener('cancel',e=>{
 if(showPlayer.classList.contains('inside-wide')){e.preventDefault();wideInside(false)}
});
document.addEventListener('fullscreenchange',wideName);
document.addEventListener('webkitfullscreenchange',wideName);
function stop(){
 showPlayer.classList.remove('inside-wide');wideName();
 movie.pause();
 if(movie.getAttribute('src')){movie.removeAttribute('src');movie.load()}
 q('#fileWarning').hidden=true;
}
function watch(on,short=false){
 const s=parentOf(cards[current]);
 if(!s.video)on=false;
 shortMode=!!(short&&s.short&&on);
 ending.hidden=!on||shortMode||!s.cues?.length;
 q('#shortCut').hidden=!s.short;
 q('#shortCut').textContent=shortMode?'Полный ролик':'Короткий обзор';
 showPlayer.hidden=!on;q('#photo').hidden=on;q('#zoomBtn').hidden=on;
 q('#views').hidden=on||!s.angles;
 if(s.film&&!s.redirect){
  const view=cards[current].view;
  const rel=on?'?tab=film':'?view='+(['quarter','evening','station'].includes(view)?view:'quarter');
  q('#more').href=s.film+rel+'&v='+v;
 }
 q('#openMovie').innerHTML=on?'К изображению':ico('play')+'Смотреть ролик';
 if(!on){stop();syncText();return}
 zoom(false);
 movie.poster=s.img;
 movie.setAttribute('aria-label',s.title+'. '+s.sub);
 movie.controls=false;movie.src=shortMode?s.short:s.video;progress();displayPlay();
 movie.play().catch(()=>{});
}
board.addEventListener('close',()=>{if(!board.open)stop()});
movie.addEventListener('error',()=>{
 if(!movie.getAttribute('src'))return;
 const issue=q('#fileWarning');issue.hidden=false;
 issue.textContent=online?'Обновите страницу для загрузки ролика.':'Для просмотра поместите папку «Ролики» рядом с файлом страницы.';
});
q('#openMovie').onclick=()=>watch(showPlayer.hidden);
q('#shortCut').onclick=()=>watch(true,!shortMode);
function updateAngles(main,at){
 const bar=q('#angles'),select=q('#angleMobile');
 if(!main.angles)return;
 const list=Object.entries(main.angles);
 if(bar.dataset.group!==main.id){
  bar.dataset.group=main.id;bar.replaceChildren();select.replaceChildren();
  for(const [id,title] of list){
   const b=el('button');b.type='button';b.textContent=title;b.dataset.view=id;
   b.setAttribute('aria-controls','photo');b.onclick=()=>show(byName(id));bar.append(b);
   select.add(new Option(title,id));
  }
 }
 select.value=at.id;
 for(const b of bar.children)b.setAttribute('aria-pressed',String(b.dataset.view===at.id));
 q('#angleCount').textContent='Ракурс '+(select.selectedIndex+1)+' из '+list.length;
}
q('#angleMobile').onchange=e=>show(byName(e.currentTarget.value));
function show(idx){
 current=idx<0?counter-1:idx;
 const s=cards[current],main=parentOf(s);
 updateAngles(main,s);
 q('#detailTitle').textContent=main.title;
 q('#sort').textContent='';
 q('#description').textContent=s.desc;
 q('#photo').classList.toggle('overhead',s.id==='cityplan'||s.id==='crosswalk');
 q('#scenePicture').src=s.img;q('#scenePicture').alt=s.sub;
 const c=q('#openMovie'),more=q('#more');
 c.hidden=!main.video;more.hidden=!main.film;
 if(main.film){
  if(main.redirect)more.href=main.film+'?v='+v+'#film-'+main.id;
  more.innerHTML=(main.video?'Подробнее':'Смотреть ролик')+ico('new');
 }else more.removeAttribute('href');
 watch(false);modal('#detail');zoom(false);
}
function jump(d){
 const s=cards[current],n=s.parent?byName(s.parent):current;
 show((n+d+counter)%counter);
}
q('#prev').onclick=()=>jump(-1);
q('#next').onclick=()=>jump(1);
q('#zoomBtn').onclick=()=>zoom(!q('#photo').classList.contains('large'));
q('#photo').onclick=e=>{
 const b=q('#photo').getBoundingClientRect();zoom(!q('#photo').classList.contains('large'),(e.clientX-b.x)/b.width,(e.clientY-b.y)/b.height);
};
board.onkeydown=e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!showPlayer.hidden||e.target.matches('select'))return;
 if(e.target.closest('#angles')&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();
  const keys=Object.keys(parentOf(cards[current]).angles);
  const k=keys.indexOf(cards[current].id),next=(k+keys.length+(e.key==='ArrowRight'?1:-1))%keys.length;
  show(byName(keys[next]));q('#angles [aria-pressed=true]').focus();return;
 }
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();jump(e.key==='ArrowRight'?1:-1)}
};
let from;
q('#photo').addEventListener('touchstart',e=>{from=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
q('#photo').addEventListener('touchend',e=>{if(!from||q('#photo').classList.contains('large'))return;
 const [x,y]=from,dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;from=null;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)jump(dx<0?1:-1)
},{passive:true});
const selects=[];
for(let i=0;i<2;i++){
 const label=el('div','pick'),select=el('select');select.setAttribute('aria-label',i?'Вторая сцена':'Первая сцена');
 const base=el('optgroup');base.label='Все сцены';
 for(const [j,s] of cards.entries())if(!s.parent)base.append(new Option(s.title,String(j)));
 select.append(base);
 for(const s of cards.filter(s=>s.angles)){
  const g=el('optgroup');g.label=s.title;
  for(const id of Object.keys(s.angles).filter(x=>x!==s.id)){
   const idx=byName(id);g.append(new Option(cards[idx].title,String(idx)));
  }
  select.append(g);
 }
 select.onchange=()=>{let idx=+select.value;if(idx===pair[1-i])pair[1-i]=pair[i];pair[i]=idx;paintPair()};
 label.appendChild(select);label.insertAdjacentHTML('beforeend',ico('d'));q('#selectors').appendChild(label);selects.push(select);
}
function paintPair(){
 const [a,b]=pair;
 for(const btn of qq('[data-pair]')){
   const [key1,key2]=btn.dataset.pair.split(' ').map(byName);
   btn.setAttribute('aria-pressed',String((a===key1&&b===key2)||(a===key2&&b===key1)));
 }
 selects[0].value=String(a);selects[1].value=String(b);
 q('#sides').hidden=over;q('#slider').hidden=!over;
 q('#side').setAttribute('aria-pressed',String(!over));q('#over').setAttribute('aria-pressed',String(over));
 if(!over)q('#sides').replaceChildren(entry(cards[a],a),entry(cards[b],b));
 else {
  for(const [name,index] of [['.top',a],['.bottom',b]]){
   const image=q('#slider '+name); image.src=cards[index].img;image.alt=cards[index].title;
  }
 }
 q('#pairTip').textContent=over?'Потяните разделитель, чтобы сравнить кадры.':'Нажмите на кадр, чтобы рассмотреть детали.';
}
for(const btn of qq('[data-pair]'))btn.onclick=()=>{
 pair=btn.dataset.pair.split(' ').map(byName);
 over=true;const u=q('#slider input');u.value='50';u.oninput();paintPair();
};
const handle=q('#slider input');handle.oninput=()=>{q('#slider').style.setProperty('--pct',handle.value+'%')};
q('#swap').onclick=()=>{pair.reverse();paintPair()};
q('#side').onclick=()=>{over=false;paintPair()};q('#over').onclick=()=>{over=true;paintPair()};
const notesBox=q('#notes'),noteSelect=q('#nGroup');
for(const s of cards.filter(s=>!s.parent))noteSelect.add(new Option(s.title,s.id));
let infoCard=0;
function explain(i){
 const s=parentOf(cards[i]),n=s.info;if(!n)return;
 if(!movie.paused)movie.pause();
 infoCard=byName(s.id);noteSelect.value=s.id;
 q('#nTitle').textContent=n.title;q('#nLead').textContent=n.lead;
 const line=(tag,text)=>Object.assign(el(tag),{textContent:text});
 q('#nStats').replaceChildren(...n.stats.map(([value,desc])=>{
  const box=el('div');box.append(line('strong',value),line('span',desc));return box;
 }));
 q('#nBlocks').replaceChildren(...n.blocks.map(([t,desc,refs])=>{
  const b=el('section'),a=el('div','links');
  for(const [label,url] of refs){
   const l=Object.assign(line('a',label),{href:url,rel:'noopener noreferrer',target:'_blank'});
   l.insertAdjacentHTML('beforeend',ico('new'));a.append(l);
  }
  b.append(line('h3',t),line('p',desc),a);return b;
 }));
 q('#nScope p').textContent=n.limit;
 const same=board.open&&parentOf(cards[current]).id===s.id;
 q('#nView').innerHTML=(same?showPlayer.hidden?'Вернуться к сцене':'Вернуться к ролику':s.id==='city'?'Открыть карту':'Открыть сцену')+ico('r');
 modal('#notes');notesBox.scrollTop=0;
}
noteSelect.onchange=()=>explain(byName(noteSelect.value));
q('#readNotes').onclick=()=>explain(current);q('#infoIndex').onclick=()=>explain(0);
q('#nView').onclick=()=>{
 const id=cards[infoCard].id;notesBox.close();
 if(board.open&&parentOf(cards[current]).id===id)return;
 if(board.open)board.close();
 if(id==='city'){
  if(location.hash!=='#map')location.hash='#map';else setMode();
 }else show(infoCard);
};
notesBox.addEventListener('close',()=>{
 if(!notesBox.open&&location.hash.startsWith('#info-'))try{history.replaceState(null,'',location.pathname+location.search)}catch{}
});
const publicPage='https://moss-sys.github.io/logo/city/';
function currentLink(){
 const link=new URL(publicPage);
 if(v!=='g1')link.searchParams.set('v',v);
 if(notesBox.open)link.hash='info-'+cards[infoCard].id;
 else if(board.open)link.hash=showPlayer.hidden?'scene-'+cards[current].id:(shortMode?'short-':'film-')+parentOf(cards[current]).id;
 else if(q('#movies').open)link.hash='films';
 else if(mode==='all')link.hash='all';
 else if(mode==='pair'){
  link.searchParams.set('a',cards[pair[0]].id);
  link.searchParams.set('b',cards[pair[1]].id);
  if(over)link.searchParams.set('split',handle.value);
  link.hash='pair';
 }
 return link.href;
}
for(const btn of qq('.send'))btn.onclick=()=>{
 if(!movie.paused)movie.pause();
 const url=currentLink();
 const label=notesBox.open?'Разбор · '+cards[infoCard].title:board.open?(showPlayer.hidden?'Кадр · '+cards[current].title:(shortMode?'Обзор · ':'Анимация · ')+parentOf(cards[current]).title):q('#movies').open?'Все анимации':mode==='map'?'Карта района':mode==='all'?'Все сцены':cards[pair[0]].title+' и '+cards[pair[1]].title.toLowerCase();
 q('#shareLabel').textContent=label;
 q('#shareLink').value=url;
 q('#tg').href='https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent('Инженерные системы города · '+label);
 q('#copyStatus').textContent='';q('#copyBtn').textContent='Скопировать ссылку';
 modal('#shareBox');
};
q('#shareLink').onclick=e=>e.currentTarget.select();
q('#copyBtn').onclick=async()=>{
 let url=q('#shareLink'),good=false;
 try{await navigator.clipboard.writeText(url.value);good=true}catch{}
 if(!good){
  url.focus();url.select();try{good=document.execCommand('copy')}catch{}
 }
 if(good)q('#copyBtn').textContent='Ссылка скопирована';
 else q('#copyStatus').textContent='Ссылка выделена. Скопируйте её через меню браузера.';
};
function fromLink(){
 const url=new URL(location.href),p=url.searchParams;
 if(url.hash==='#pair'){
  let a=byName(p.get('a')),b=byName(p.get('b'));
  if(a>=0&&b>=0&&a!==b){
   pair=[a,b];over=p.has('split');
   handle.value=over?String(Math.min(100,Math.max(0,Number(p.get('split'))||0))):'50';
   handle.oninput();
  }
 }
 setMode();
 if(location.hash==='#films'){modal('#movies');return}
 const explainKey=location.hash.match(/^#info-([a-z]+)$/);
 if(explainKey&&byName(explainKey[1])>=0){explain(byName(explainKey[1]));return}
 const matches=location.hash.match(/^#(scene|film|short)-([a-z]+)$/);
 if(matches&&byName(matches[2])>=0){
  const n=byName(matches[2]);
  show(n);
  if(matches[1]==='film'||matches[1]==='short'){
   if(cards[n].video)watch(true,matches[1]==='short');
   else if(cards[n].film)q('#more').focus();
  }
 }
}
q('#movies').addEventListener('close',()=>{
 if(!q('#movies').open&&location.hash==='#films'){
  try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 }
});
board.addEventListener('close',()=>{
 if(!board.open&&/^#(film|scene|short)-/.test(location.hash)){
  try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 }
});
brand(new URLSearchParams(location.search).get('v')||'g1');
fromLink();
})();
