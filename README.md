Application for managing todos

Проектът представлява web приложение за управление на todos (задачи).

Необходими технологии преди стартиране

Версия на node.js - 10.9.2 - Ако нямате изтеглен node.js можете да го направите от тук: https://nodejs.org/en/download


Стъпки за стартиране на приложението

За да стартирате програмата влезнете в директорията на проекта и изпълнете следната команда в командния прозорец: npm run dev

Технологиите използвани в проекта са: HTML, CSS, JavaScript, React

1. HTML - HyperText Markup Language - изграждане на главната структура на страниците на приложението. CSS - Cascading Style Sheets - отговаря за стилизирането на страниците, външния им вид, разположение на елементи, цветове, шрифтове, анимации и др. JavaScript - js - програмния език, който се грижи за интерактивността на един уеб сайт. Той контролира държанието на страницата.

2. Накратко за React: React.js е JavaScript библиотека, създадена за изграждане на интерактивни потребителски интерфейси (UI), главно за уеб приложения.

Проектът представен накратко:

Данните за всяко едно todo се извлизачат от следния API: http://jsonplaceholder.typicode.com/todos
Всяко едно todo представлява обект със следната структура:
 
{ 
  "userId": 1, 
  "id": 4, 
  "title": "et porro tempora", 
  "completed": true 
}

След стартиране на приложението, данните се зареждат автоматично в две колони: лявата е за Pending, а дясната еза  Completed. Разпределят се в зависимост от стойността на полето на всяко едно Todo ("completed": true или "completed": false)

<img width="1407" height="906" alt="image" src="https://github.com/user-attachments/assets/bc42401e-da30-4057-84c0-35630de36ed0" />

И двете колони разполагат със заглавие
<img width="633" height="65" alt="image" src="https://github.com/user-attachments/assets/d53ed1b7-b0b2-4ad1-a046-70a2a16dc5bc" />
<img width="628" height="67" alt="image" src="https://github.com/user-attachments/assets/5be90ed4-bc7e-427d-975b-bedfbe92397e" />

Като в тези заглавия се показва и реално колко pending и колко completed todos има
<img width="636" height="70" alt="image" src="https://github.com/user-attachments/assets/d113e06c-bc1b-4cee-aa89-f1d023c7f287" />
<img width="632" height="73" alt="image" src="https://github.com/user-attachments/assets/0a10c8a7-a93b-4bad-8f47-076133522164" />

В приложението, всеки един todo обект е представен посредством "карта", изглеждаща по следния начин:

За pending todo (атрибут "completed": false)
<img width="452" height="147" alt="image" src="https://github.com/user-attachments/assets/3150130b-3392-4b61-8608-060777f93074" />

Всяка една "карта" представляваща pending todo разполага и с Done бутон, който служи за преместване на незавършеното todo от Pending колоната в Completed колоната (завършване на даденото todo)
<img width="451" height="143" alt="image" src="https://github.com/user-attachments/assets/74b6b168-4e02-45f6-97d0-41e6b5d2cd7b" />


За completed todo (атрибут "completed": true)
<img width="453" height="152" alt="image" src="https://github.com/user-attachments/assets/9c08d8d7-9be1-433e-b32b-7429f5e8a3d1" />

Всяка една "карта" представляваща completed todo разполага и с Undo бутон, който служи за преместване на завършеното todo от Completed колоната обратно в Pending колоната
<img width="453" height="151" alt="image" src="https://github.com/user-attachments/assets/2b1d8c57-7dec-4601-b296-6f29dbcd649f" />

Лявата колона (Pending) разполага с един филтър и единцвид сортиране
<img width="463" height="83" alt="image" src="https://github.com/user-attachments/assets/01f6185c-2c4e-42c1-a0a8-d3b8194ea919" />

Filter by user
<img width="218" height="83" alt="image" src="https://github.com/user-attachments/assets/7daadcb1-f2eb-4710-b570-f8597cf34994" />

Филтрира всички todos по userId. Засяга както Pending колоната, така и Comleted колоната
<img width="1403" height="859" alt="image" src="https://github.com/user-attachments/assets/3a593f9e-686e-4404-9088-a6bdf48c3626" />

Sort Alphabetically
<img width="217" height="82" alt="image" src="https://github.com/user-attachments/assets/afef9123-f0b4-4581-9218-7c8986850ca1" />

Сортира само лявата колона (Pending) по азбучен ред. Разполага с 3 състояния:
   1. Default - по подразбиране, не сортирани елементи
   2. A -> Z - в нарастващ ред
   3. Z -> A - в намаляващ ред
<img width="1401" height="867" alt="image" src="https://github.com/user-attachments/assets/72604e46-011d-4482-aa35-283d837cf1fb" />





















