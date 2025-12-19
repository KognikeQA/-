describe('Проверка авторизации', function () {

   it('Верный пароль и верный логин', function () {
        cy.visit('https://login.qa.studio/'); //Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверить цвет кнопки

        cy.get('#mail').type('german@dolnikov.ru'); // Ввели верный логин
        cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
        cy.get('#loginButton').click(); // Нажал войти

        cy.wait(5000);

        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // Проверить что авторизация прошла успешно
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть крестик и он виден для пользователя

   })

   it('Забыли пороль', function () {
        cy.visit('https://login.qa.studio/'); //Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверить цвет кнопки

        cy.get('#forgotEmailButton').click(); // Нажал войти

        cy.wait(5000);

        cy.get('#mailForgot').type('Perman@dolnikov.ru'); // Ввели любой логин
        cy.get('#mailForgot').should('be.visible'); // Текст виден пользователю
        cy.get('#exitRestoreButton > .exitIcon').should('be.visible'); // Есть крестик и он виден для пользователя

   })

   it('Неверный пароль', function () {
        cy.visit('https://login.qa.studio/'); //Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверить цвет кнопки

        cy.get('#mail').type('german@dolnikov.ru'); // Ввели верный логин
        cy.get('#pass').type('qa_one_love'); // Ввели верный пароль
        cy.get('#loginButton').click(); // Нажал войти

        cy.wait(5000);

        cy.get('#messageHeader').contains('Такого логина или пароля нет');
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть крестик и он виден для пользователя

   })

    it('Неверный Логин', function () {
        cy.visit('https://login.qa.studio/'); //Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверить цвет кнопки

        cy.get('#mail').type('perman@dolnikov.ru'); // Ввели верный логин
        cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
        cy.get('#loginButton').click(); // Нажал войти

        cy.wait(5000);

        cy.get('#messageHeader').contains('Такого логина или пароля нет');
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть крестик и он виден для пользователя

   })

    it('Неверная валидация @', function () {
        cy.visit('https://login.qa.studio/'); //Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверить цвет кнопки

        cy.get('#mail').type('permandolnikov.ru'); // Ввели верный логин
        cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
        cy.get('#loginButton').click(); // Нажал войти

        cy.wait(5000);

        cy.get('#messageHeader').contains('Нужно исправить проблему валидации');
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю
        

   })

   it('Приведение к строчным буквам', function () {
        cy.visit('https://login.qa.studio/'); //Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверить цвет кнопки

        cy.get('#mail').type('GerMan@Dolnikov.ru'); // Ввели верный логин
        cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
        cy.get('#loginButton').click(); // Нажал войти

        cy.wait(5000);

        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // Проверить что авторизация прошла успешно
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть крестик и он виден для пользователя
 })

})