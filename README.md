[![Build and Deploy](https://github.com/AleksandrMuzhev/ahj-trello/actions/workflows/web.yml/badge.svg)](https://github.com/AleksandrMuzhev/ahj-trello/actions/workflows/web.yml)

# Trello Clone

Клон Trello для управления задачами с Drag-and-Drop функциональностью.

## Функциональность

- 3 фиксированные колонки (TODO, IN PROGRESS, DONE)
- Добавление карточек (кнопка "Добавить карточку")
- Удаление карточек (крестик с подтверждением)
- Drag-and-drop перемещение карточек между колонками
- Сохранение состояния в LocalStorage (данные сохраняются после перезагрузки)

## Технологии

- JavaScript (CommonJS)
- Webpack
- HTML5/CSS3
- GitHub Actions (CI/CD)

## Установка и запуск

```bash
# Клонирование репозитория
git clone https://github.com/AleksandrMuzhev/ahj-trello.git

# Установка зависимостей
cd ahj-trello
yarn install

# Запуск в режиме разработки
yarn start

# Сборка production версии
yarn build
```

## Ссылки

[GitHub Pages](https://AleksandrMuzhev.github.io/ahj-trello/)