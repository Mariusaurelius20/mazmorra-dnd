# Roadmap — RPG de la Capital y la Cripta

Hoja de ruta de versiones para el Acto 1 (`v1.0.0`) y futuras expansiones.

## Desarrollo (Pre-lanzamiento)

- [x] **v0.1.0 — Motor de mapa y movimiento**
  - Cuadrícula 2D (17×9) con cámara fija centrada en el jugador.
  - Movimiento por casillas (`WASD` / Flechas) y colisiones contra muros y bordes.
- [ ] **v0.2.0 — Capital del Reino y transiciones**
  - Optimizar `renderer.js` (*DOM Pooling*) y separar mapa en 2 capas (suelo + objetos/puertas/carteles).
  - Mapa de la Capital (tiendas, Taberna, carteles, Puerta Norte y Puerta Sur cerrada) conectado con la Cripta.
- [ ] **v0.3.0 — Grupo de 3 héroes y Taberna**
  - Clases (Guerrero, Pícaro y Mago), progresión por nivel y 3 ranuras de equipo.
  - Reserva en Taberna y llegada de novatos gratuitos de nivel 1 ante derrota total.
- [ ] **v0.4.0 — Combate 3v3 por turnos**
  - Habilidades por clase, amuletos con efectos únicos (como *Moneda del Tahúr*) y Piedra de Revivir.
  - IA enemiga escalonada (aleatoria, condicional y por fases).
- [ ] **v0.5.0 — Economía, tiendas y Buscaminas**
  - Motor único de tiendas para Pociones, Armaduras y Amuletos.
  - Oro, cofres con minijuego de Buscaminas y Mercader Ambulante.
- [ ] **v0.6.0 — La Cripta (6 salas), Némesis y Falso Boss**
  - Salas 1–3 (normales), Salas 4–5 (fuertes) y regla de *Party Wipe* con subida de aura.
  - Sala 6: combate contra el Falso Boss (*Simulacro Encapuchado*) y cierre del Acto 1.
- [ ] **v0.7.0 — Guardado híbrido y pulido**
  - Guardado en `localStorage` + exportar/importar partida en `.json`.
  - Diálogos de los 4 comerciantes y pantallas de inicio, victoria y derrota.
- [ ] **v0.8.0 — Pixel Art**
  - Sustituir cuadrados de colores por sprites de Aseprite (`.png`/`.webp`) en `assets/`.

## Lanzamiento y futuro

- [ ] **v1.0.0 — Lanzamiento oficial (Acto 1)** en GitHub Pages.
- [ ] **v1.0.1+ — Parches** de errores tras el lanzamiento.
- [ ] **v1.1.0+ — Expansiones (Acto 2):** misiones en casas con detalle, apertura de la Puerta Sur, pisos inferiores y 2 finales.