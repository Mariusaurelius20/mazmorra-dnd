# Roadmap — Mazmorra D&D

Hoja de ruta de versiones para el desarrollo del Acto 1 (`v1.0.0`) y futuras expansiones.

## Desarrollo (Pre-lanzamiento)

- [ ] **v0.1.0 — Motor de mapa y movimiento**
  - Cuadrícula 2D en HTML/CSS con cámara fija centrada en el jugador (estilo Pokémon clásico).
  - Movimiento por casillas (`WASD` / Flechas) y colisiones contra paredes.
- [ ] **v0.2.0 — Portales e interacción**
  - Conexión ida y vuelta entre el Pueblo y la Sala 1 de la mazmorra.
  - Tecla de acción (`Espacio` / `Enter`) y caja de texto inferior.
- [ ] **v0.3.0 — Clases, HUD y dados d20**
  - Selección de clase (Guerrero, Pícaro, Mago) con estadísticas base.
  - Interfaz de estado (vida, atributos) y registro de eventos (*Log*) con tiradas d20.
- [ ] **v0.4.0 — Enemigos y combate por turnos**
  - Enemigos patrullando en tiempo real dentro de su zona limitada (congelados fuera de exploración).
  - Combate por turnos completo (atacar, recibir daño, victoria/derrota).
- [ ] **v0.5.0 — Trampas, cofres e inventario**
  - Trampas con tirada de destreza (d20) y cofres con recompensas.
  - Inventario básico: pociones curativas y equipo de arma.
- [ ] **v0.6.0 — Pueblo funcional**
  - 1 NPC con caja de diálogo interactiva.
  - Tienda básica para comprar pociones o mejorar el arma con oro.
- [ ] **v0.7.0 — Mazmorra completa (Acto 1)**
  - 3 salas de mazmorra con dificultad creciente, 2 miniboses y 1 jefe final.
  - Pantallas de Victoria / Game Over con reinicio limpio de la partida.
- [ ] **v0.8.0 — Pixel Art y pulido**
  - Sustituir el *programmer art* por sprites `.png` en `assets/` con escalado nítido (`pixelated`).
  - Pulido visual de la interfaz.

## Lanzamiento

- [ ] **v1.0.0 — Lanzamiento oficial (Acto 1)**
  - Balanceo final y pruebas completas sin errores en consola.
  - `README.md` actualizado, *Release* oficial en GitHub y publicación en GitHub Pages.

## Post-lanzamiento y futuro

- [ ] **v1.0.1+ — Parches (*Hotfixes*)**
  - Corrección de bugs detectados tras el lanzamiento de la `v1.0.0`.
- [ ] **v1.1.0+ — Expansiones (Juego completo)**
  - Tablón de misiones en el pueblo y entrega de recompensas.
  - Eventos dinámicos (mercader raro activado mediante pistas de NPCs).
  - Mejoras avanzadas de equipo y nuevas salas/pisos.