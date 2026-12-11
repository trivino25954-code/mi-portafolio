# Backlog de mi-portafolio

Este archivo es el **plan** del proyecto. Cada historia de usuario (HU) de aquí
se convierte en un **issue** en GitHub, se pone en el **tablero** de GitHub
Projects y se cierra con un **commit** que diga `closes #número`.

Formato de cada criterio de aceptación:

> `- [ ] Dado <contexto>, cuando <acción>, entonces <resultado esperado>.`

Cuando crees el issue en GitHub, escribe su número en la línea **Issue:**
(por ejemplo `**Issue:** #4`).

---

## HU-01 · Menú de navegación fijo  ✅ (ejemplo resuelto)

**Historia:** Como visitante del portafolio, quiero un menú fijo en la parte superior, para ir a cualquier sección sin hacer scroll.

**Etiquetas:** historia, frontend, prioridad-alta · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que abro el portafolio, cuando miro la parte superior, entonces veo un menú con enlaces a "Sobre mí", "Proyectos" y "Contacto".
- [ ] Dado que estoy en la parte de arriba, cuando hago clic en "Proyectos", entonces la página baja hasta la sección de proyectos.
- [ ] Dado que hice scroll hasta el final, cuando miro la parte superior de la pantalla, entonces el menú sigue visible.

**Issue:** #

---

## HU-02 · Sección de habilidades  ✅ (ejemplo resuelto)

**Historia:** Como reclutador, quiero ver las habilidades técnicas del aprendiz en una lista, para evaluar rápidamente si su perfil encaja con la vacante.

**Etiquetas:** historia, frontend · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que abro el portafolio, cuando llego a la sección "Habilidades", entonces veo al menos 6 habilidades técnicas.
- [ ] Dado que estoy en la sección "Habilidades", cuando la leo, entonces las habilidades están agrupadas en "Frontend" y "Herramientas".
- [ ] Dado que estoy en el menú, cuando hago clic en "Habilidades", entonces la página baja hasta esa sección.

**Issue:** #

---

## HU-03 · Pie de página con redes

**Historia:** Como visitante, quiero un pie de página con el año y los enlaces a las redes del aprendiz, para contactarlo desde cualquier parte de la página.

**Etiquetas:** historia, frontend · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que desplazo el portafolio hasta el final, cuando aparece el pie de página, entonces veo el año actual y el nombre del autor.
- [ ] Dado que estoy en el pie de página, cuando miro los enlaces, entonces aparecen enlaces a GitHub y LinkedIn.
- [ ] Dado que hago clic en un enlace de red, cuando el navegador abre el destino, entonces el enlace se muestra en una pestaña nueva.

**Issue:** #

---

## HU-04 · Enlace al repositorio en cada proyecto

**Historia:** Como reclutador, quiero que cada tarjeta de proyecto tenga un enlace a su repositorio en GitHub, para revisar el código que escribió el aprendiz.

**Etiquetas:** historia, frontend · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que estoy en la sección de proyectos, cuando miro una tarjeta, entonces veo un enlace visible a su repositorio.
- [ ] Dado que hago clic en el enlace de una tarjeta, cuando el navegador abre el destino, entonces el repositorio aparece en una pestaña nueva.
- [ ] Dado que reviso las tres tarjetas, cuando verifico sus enlaces, entonces las tres apuntan a direcciones de GitHub válidas.

**Issue:** #

---

## HU-05 · Portafolio adaptable al celular

**Historia:** Como visitante que usa el celular, quiero que el portafolio se vea bien en pantallas pequeñas, para leerlo sin hacer zoom ni scroll horizontal.

**Etiquetas:** historia, frontend, prioridad-alta · **Estimación:** M

**Criterios de aceptación:**

- [ ] Dado que abro el portafolio con un ancho menor a 600 px, cuando se carga la página, entonces las tres tarjetas se muestran una debajo de otra.
- [ ] Dado que navego en una pantalla pequeña, cuando desplazo horizontalmente, entonces no aparece scroll horizontal.
- [ ] Dado que la página se muestra en celular, cuando uso el menú, entonces los enlaces son legibles y permiten llegar a cada sección.

**Issue:** #

---

## HU-06 · Botón volver arriba

**Historia:** Como visitante del portafolio, quiero un botón para volver rápidamente al inicio, para desplazarme por la página sin usar la barra de navegación.

**Etiquetas:** historia, frontend · **Estimación:** S

**Criterios de aceptación:**

- [ ] Dado que estoy cerca del inicio de la página, cuando cargo el portafolio, entonces el botón volver arriba permanece oculto.
- [ ] Dado que hago scroll hacia abajo, cuando paso de 300 píxeles, entonces aparece el botón volver arriba.
- [ ] Dado que el botón está visible, cuando hago clic sobre él, entonces la página vuelve suavemente a la parte superior.

**Issue:** #
