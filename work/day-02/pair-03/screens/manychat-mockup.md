# Макет сценария ManyChat · IG · Backend Guide · Reel 01

> **Примечание:** Доступа к Instagram и ManyChat нету. Публикация поста и реальная доставка в Direct не проверялись. Макет составлен по материалам `pair-03/messages.md` и ТЗ.

## 1. Публикация в Instagram
- **Обложка:** `pair-03/backend-guide.png` (Как начать изучать backend», слово «ГАЙД).
- **Подпись:** Хотите чек-лист Как начать изучать backend? Напишите ГАЙД в комментариях - получите ссылку в Direct.
- **Комментарии:** включены.

## 2. Триггер (When)
- **Канал:** Instagram.
- **Событие:** User comments on your Post or Reel.
- **Источник:** Specific Post or Reel - только конкретный пост с обложкой «ГАЙД».
- **Ключевое слово:** `ГАЙД` (запуск по указанным словам).
- **Отрицательный пример:** комментарий «ГАЙД» под другим постом не запускает сценарий, т.к. выбран конкретный пост; комментарий «Спасибо» под этим постом тоже не запускает.

## 3. Public Reply (ответ под комментарием)
Проверьте Direct - там будет ссылка на материал

## 4. Private Reply / Opening DM (личное сообщение в Direct)
Привет! Вот чек-лист «Как начать изучать backend». Нажмите «Получить материал», чтобы открыть его на сайте.

- **Кнопка:** `Получить материал`
- **Действие кнопки:** Open website
- **Website URL:**  
  `https://ga4-analytics-lab-rpo2.vercel.app/guide.html?utm_source=instagram&utm_medium=social&utm_campaign=backend_guide&utm_content=reel01`

## 5. Схема пути (от комментария до заявки)

```
Комментарий «ГАЙД» под конкретным постом
        │
        ▼
Trigger: Instagram · User comments on your Post or Reel (Specific Post)
        │
        ├─► Public Reply: «Проверьте Direct - там будет ссылка на материал»
        │
        └─► Private Reply (Direct): сообщение + кнопка «Получить материал»
                │
                ▼
        Open website: guide.html
        ?utm_source=instagram&utm_medium=social&utm_campaign=backend_guide&utm_content=reel01
                │
                ▼
        Кнопка сайта «Перейти к заявке» (guide.js → cta_click: button_name=guide_to_form, page_section=backend_guide)
                │
                ▼
        contacts.html (4 UTM перенесены) → отправка формы → generate_lead
```

## 6. Название сценария
IG · Backend Guide · Reel 01

## 7. Что не проверялось
Реальная публикация поста в Instagram.

Реальная доставка комментария/ответа и сообщения в Direct.

Статус Set Live / Preview в ManyChat (нет доступа).
