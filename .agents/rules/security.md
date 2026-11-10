---
trigger: model_decision
description: "Aplica al manejar credenciales, tokens, claves de API, cadenas de conexión, archivos .env o datos sensibles."
---

# Seguridad y Secretos

* Prohibido escribir claves de API, tokens JWT, contraseñas, claves privadas o cadenas de conexión en código, tests o documentación.
* Todo valor que varíe por entorno vive en variables de entorno (`.env`).
* `.env` nunca se versiona: debe figurar en `.gitignore`.
* Al añadir, cambiar o quitar una variable, actualiza `.env.example` en el mismo cambio, con nombres representativos y valores de muestra seguros.
