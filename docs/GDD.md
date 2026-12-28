# GDD — RPG de la Capital y la Cripta

Resumen vivo de diseño para la versión `v1.0.0` (Acto 1) y futuras expansiones.

## 1. Mundo y estética

- **Capital del Reino:** mini-ciudad en cuadrícula de calles rectas (estilo Pokémon GBA/DS) con plaza central y fuente, ~20 casas (mayoría decorativas; casas con detalle reservadas para misiones en `v1.1.0+`), 3 tiendas (Pociones, Armaduras, Amuletos), Taberna, carteles en cruces, Puerta Norte hacia la Cripta y Puerta Sur cerrada para expansiones.
- **La Cripta (Acto 1 — 6 salas):** ruinas de piedra gris iluminadas con antorchas.
  - Salas 1–3: enemigos normales.
  - Salas 4–5: enemigos fuertes.
  - Sala 6: combate contra el Falso Boss.

## 2. Historia y lore

- **Inicio:** un Rey arrogante contrata a tu grupo de mercenarios para bajar a la Cripta y recuperar una reliquia robada.
- **La verdad oculta:** el villano real era el Caballero más leal del Rey. Fue enviado a una misión sin refuerzos, perdió a sus compañeros y familia, fue dado por muerto y reemplazado por tu grupo. Juró venganza y preparó la Cripta como una trampa.
- **Falso Boss (Sala 6 — Simulacro Encapuchado):** derriba de forma guiada a un héroe para enseñar el uso de la **Piedra de Revivir**. Al derrotarlo, se desvanece, expulsa al grupo de la Cripta y resuena la voz del villano real: *"¿En serio creías que era tan débil?"*.
- **Acto 2 (`v1.1.0+`):** 2 finales posibles al descubrir la verdad (entregar la reliquia al Rey y ser traicionado, o negarte y abandonar el reino).

## 3. Héroes y combate (3v3 por turnos)

- **Grupo:** 3 héroes activos + reserva en la Taberna (si caen todos y no queda reserva, llegan novatos gratuitos de nivel 1).
- **Progresión:** mixta (subida de nivel + 1 objeto por ranura de equipo según rareza).
- **Clases:**
  - **Guerrero (Tanque):** amuletos desbloqueables por nivel/tienda (*Corazón de Hierro*, *Sello de la Grieta*, *Yugo del Mártir*).
  - **Pícaro (Asesino):** definitiva *Danza de Cuchillas* + amuleto raro de usos limitados **Moneda del Tahúr** (desbloquea *Lanzar Moneda*: cara = más daño, cruz = mitad de daño).
  - **Mago (Área/Control):** definitiva *Lluvia de Meteoros* (`v1.0.0`) y *Pacto del Vacío* desbloqueable más adelante.
- **Party Wipe y Sistema Némesis:** si caen los 3 héroes a la vez, el villano te expulsa sin el botín de la incursión y el enemigo vencedor evoluciona su aura.

## 4. Economía y eventos

- **Oro y tiendas:** oro obtenido en la Cripta para comprar en las 3 tiendas especializadas (Pociones, Armaduras, Amuletos) y en el **Mercader Ambulante** ocasional.
- **Cofres interactivos:** minijuego de **Buscaminas** para abrir cofres en sala.

## 5. Base técnica y arte

- **Tecnología:** HTML, CSS Grid y JavaScript puro (sin motores externos), publicado en GitHub Pages.
- **Arte (`v0.8.0`):** sprites creados con Aseprite exportados a `.png`/`.webp` en `assets/` (`16×16` en mapa, `32×32` en combate, `64×64` en jefes), sin texto incrustado en las imágenes.