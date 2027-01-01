# Shikimori · SadLaboka

Оформление [моего профиля на Shikimori](https://shikimori.io/SadLaboka) с четырьмя цветовыми схемами, анимированными фонами и аватаром. Стиль также меняет меню, списки аниме и манги, каталог и фильтры.

## Цветовые схемы

| Схема | Палитра | Полный CSS |
| --- | --- | --- |
| Основная | Синий и малиновый | [styles_optimized.css](styles_optimized.css) |
| Emerald & Scarlet | Изумрудный и алый | [styles.css](css/themes/emerald-scarlet/styles.css) |
| Gold & Jade | Золотой и бирюзовый | [styles.css](css/themes/gold-jade/styles.css) |
| Frieren & Fern | Голубой и сиреневый | [styles.css](css/themes/frieren-fern/styles.css) |

Чтобы сменить схему вручную, замени весь CSS в настройках оформления Shikimori содержимым нужного файла. Разметка раздела «Обо мне» и блока TOP находится в [about.md](about.md).

### Основная схема

![Профиль SadLaboka в сине-малиновой гамме](docs/images/profile-main.png)

### Emerald & Scarlet

![Зоро и Шанкс по сторонам профиля с изумрудными и алыми акцентами](docs/images/profile-emerald-scarlet.png)

### Gold & Jade

![Улькиорра и Йоруичи по сторонам профиля с золотыми и бирюзовыми акцентами](docs/images/profile-gold-jade.png)

### Frieren & Fern

![Фрирен среди голубых цветов слева, Ферн в сиреневом сиянии справа. Сверху цветы переплетаются с фиолетовыми шипами](docs/images/profile-frieren-fern.jpg)

## Расширение Firefox

[Расширение](extensions/firefox/README.md) работает только с аккаунтом **SadLaboka**. В меню можно выбрать любую схему или вернуть предыдущий CSS. Нажатие на анимированный аватар в профиле переключает схемы по кругу.

**Основная → Emerald & Scarlet → Gold & Jade → Frieren & Fern → Основная**

![Пример переключения схем нажатием на аватар](docs/images/firefox-theme-switch-demo.webp)

### Установка

1. Скачай файл `.xpi` из раздела **Assets** в [последнем выпуске](https://github.com/SadLaboka/shikimori/releases/latest).
2. В Firefox открой `about:addons`, нажми ⚙ и выбери «Установить дополнение из файла…».
3. Выбери скачанный файл и подтверди установку.

Для автоматического переключения по расписанию используется [GitHub Actions](docs/scheme-rotation.md). Автосмена работает и при закрытом браузере.

## Документация и авторство

[Сборка CSS](docs/components.md) · [Предпросмотр](docs/preview.md) · [Публикация](docs/deployment.md) · [Обновления Firefox](docs/firefox-release.md)

В оформлении используются стили **ed-main** и [CSS-club](https://shikimori.io/clubs/811-css-club-nastroyka-vneshnego-vida-sayta), а также шрифты Rubik Spray Paint и DynaPuff из Google Fonts. [Источники стороннего CSS](vendor/README.md).

Права на сторонний код, шрифты и изображения принадлежат их правообладателям.
