# 🌤️ Aplicación del Clima

## 📌 Descripción del Proyecto

Esta es una aplicación web sencilla desarrollada con HTML, CSS y JavaScript que permite a los usuarios consultar el clima actual de cualquier ciudad ingresando su nombre.

La aplicación utiliza la API de **Open-Meteo** para:

* Convertir el nombre de una ciudad en coordenadas (latitud y longitud)
* Obtener datos meteorológicos en tiempo real

Incluye validaciones de entrada y manejo de errores para mejorar la experiencia del usuario.

---

## ⚙️ Instalación

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

1. Clona el repositorio o descarga los archivos:

   ```bash
   git clone <url-del-repositorio>
   ```

2. Abre la carpeta del proyecto en tu editor (por ejemplo, VS Code).

3. Ejecuta el archivo `index.html` en tu navegador:

   * Puedes hacer doble clic
   * O usar una extensión como **Live Server** en VS Code

---

## 🚀 Guía de Uso

1. Escribe el nombre de una ciudad en el campo de texto
   Ejemplo: `Bogotá`, `Madrid`, `New York`

2. Haz clic en el botón **Buscar**

3. La aplicación mostrará:

   * Nombre de la ciudad y país
   * Temperatura actual en °C

4. En caso de error:

   * Se mostrará un mensaje si la ciudad no existe
   * Se validará que el input sea correcto

---

## 🧪 Ejemplo de Resultado

```html
Bogotá, Colombia
🌡️ Temperatura: 18°C
```

---

## ✨ Funcionalidades

* 🔍 Búsqueda de ciudades por nombre
* 🌍 Conversión de ciudad a coordenadas (Geocoding API)
* 🌦️ Consulta del clima actual (Open-Meteo API)
* ⚠️ Manejo de errores:

  * Ciudad no encontrada
  * Error de red
  * Input inválido
* 🧹 Validación de entrada (solo letras y espacios)
* 🖥️ Render dinámico de resultados en pantalla
* 📝 Registro de respuestas en consola

---

## 🚧 Mejoras Futuras

Algunas ideas para seguir mejorando la aplicación:

* 🌡️ Mostrar más datos:

  * Humedad
  * Velocidad del viento
  * Sensación térmica

* 🎨 Mejorar el diseño:

  * Interfaz tipo app móvil
  * Iconos según el clima

* ⏳ Indicador de carga ("Cargando...")

* 📍 Geolocalización automática del usuario

* 🔁 Evitar múltiples peticiones simultáneas

* 🌐 Soporte para múltiples idiomas

* 📊 Historial de búsquedas recientes

---

## 🛠️ Tecnologías Utilizadas

* HTML5
* CSS3
* JavaScript (ES6+)
* Fetch API
* Open-Meteo API

---

## 📞 Soporte

Si tienes dudas o deseas contribuir al proyecto, puedes contactar al desarrollador o abrir un issue en el repositorio.

---

## 📄 Licencia

Este proyecto es de uso educativo y puede ser modificado libremente.
