# QA Kata Playwright Automation

##  Descripción del Proyecto

Este proyecto contiene pruebas automatizadas UI y API para la aplicación Contact List:

- UI: https://thinking-tester-contact-list.herokuapp.com/
- API: https://documenter.getpostman.com/view/4012288/TzK2bEa8

La solución fue implementada usando Playwright con JavaScript, aplicando principios BDD mediante Gherkin y arquitectura Page Object Model (POM).

---

#  Tecnologías Utilizadas

- Playwright
- Cucumber
- JavaScript
- Gherkin
- Faker
- dotenv
- Git

---

#  Arquitectura del Proyecto

El proyecto sigue una arquitectura modular basada en Page Object Model (POM), permitiendo reutilización, mantenibilidad y escalabilidad.

## Estructura

```bash
qa-kata-playwright/
│
├── api/
├── data/
├── features/
├── hooks/
├── pages/
├── reports/
├── steps/
├── tests/
├── utils/
│
├── .env
├── cucumber.js
├── package.json
├── playwright.config.js