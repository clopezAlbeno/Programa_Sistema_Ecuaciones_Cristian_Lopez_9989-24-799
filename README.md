# 🔢 Solucionador de Sistemas de Ecuaciones

Una aplicación web interactiva para resolver sistemas de ecuaciones lineales 2x2 y 3x3 con visualización gráfica y métodos paso a paso.

## ✨ Características

- **Sistemas 2x2 y 3x3**: Resuelve sistemas de ecuaciones lineales
- **Múltiples Métodos**:
  - Eliminación de Gauss
  - Regla de Cramer
  - Método de Sustitución
- **Visualización Gráfica**: Gráficas interactivas usando Chart.js
- **Pasos Detallados**: Muestra cada paso de la resolución
- **Verificación**: Verifica automáticamente las soluciones
- **Interfaz Moderna**: Diseño responsivo y atractivo

## 🚀 Cómo Usar

1. **Selecciona el tipo de sistema**: 2x2 o 3x3
2. **Elige el método de resolución**: Gauss, Cramer o Sustitución
3. **Ingresa los coeficientes** de tus ecuaciones
4. **Presiona "Resolver Sistema"**
5. **Visualiza la solución**, los pasos y la gráfica

### Ejemplo de Entrada para Sistema 2x2

```
Ecuación 1: 2x + 3y = 8
Ecuación 2: 4x - y = 5
```

### Ejemplo de Entrada para Sistema 3x3

```
Ecuación 1: x + 2y + z = 6
Ecuación 2: 2x - y + 3z = 4
Ecuación 3: 3x + y - 2z = 7
```

## 📁 Estructura del Proyecto

```
programaParcial/
├── index.html         # Archivo principal HTML
├── styles.css         # Estilos y diseño responsivo
├── app.js            # Lógica principal de la aplicación
├── math-utils.js     # Funciones matemáticas y algoritmos
├── README.md         # Este archivo
└── .gitignore        # Archivos ignorados por Git
```

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura de la página
- **CSS3**: Diseño responsivo y moderno
- **JavaScript**: Lógica de la aplicación
- **Chart.js**: Bibliotéca para gráficas interactivas

## 📊 Métodos Matemáticos Implementados

### Eliminación de Gauss
Transforma el sistema en forma escalonada (triangular superior) mediante operaciones fila.

### Regla de Cramer
Utiliza determinantes para encontrar cada variable:
```
x = det(Ax) / det(A)
y = det(Ay) / det(A)
z = det(Az) / det(A)
```

### Sustitución
Despeja una variable de una ecuación y la sustituye en las otras.

## 🎨 Características del Diseño

- **Gradiente Purple**: Tema visual moderno
- **Interfaz Responsiva**: Funciona en desktop, tablet y móvil
- **Validación en Tiempo Real**: Muestra errores claramente
- **Visualización Gráfica**: Las ecuaciones se grafican automáticamente
- **Accesibilidad**: Contraste adecuado y elementos claros

## 📝 Notas Importantes

- Los coeficientes pueden ser números decimales (ej: 2.5, -3.14)
- El sistema valida que la matriz sea no singular (determinante ≠ 0)
- Se muestran 6 decimales de precisión en los resultados
- La verificación comprueba que la solución satisface todas las ecuaciones

## 🌐 Despliegue en GitHub Pages

Para desplegar esta aplicación en GitHub Pages:

1. Crea un repositorio en GitHub
2. Sube los archivos a la rama `main`
3. Ve a Settings → Pages
4. Selecciona `main` como rama de origen
5. La aplicación estará disponible en: `https://tu-usuario.github.io/repo-nombre`

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Proyecto desarrollado como herramienta educativa para resolver sistemas de ecuaciones lineales.

---

**¿Preguntas o Sugerencias?** Crea un issue o contribuye al proyecto.
