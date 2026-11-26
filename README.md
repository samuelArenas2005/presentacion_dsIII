# FleetOps — Telemetría y Rutas (Grupo 06) · Presentación Interactiva

Presentación interactiva en lienzo espacial 2D/3D (HTML + CSS + GSAP) para la exposición de 10 minutos del microservicio **Telemetría y Rutas** (Universidad del Valle · Desarrollo de Software III · 750027C).

## Cómo abrirla

Funciona **100 % sin conexión** (logos, fuentes Montserrat / JetBrains Mono, iconos Lucide, GSAP y diagramas del proyecto están integrados localmente):

- Haz doble clic en `index.html` en Chrome o Edge.
- Presiona `F11` para pantalla completa.

## Controles

| Acción | Control |
| :--- | :--- |
| Avanzar paso a paso | `Espacio`, `→`, `Enter` o clic en el lienzo |
| Retroceder paso | `←` o `Backspace` |
| Mapa espacial completo (17 escenas) | `O` o `Tab` |
| Índice de escenas por fase | `M` o botón **Escenas** |
| Ampliar cualquier diagrama o captura | Clic sobre la imagen |
| Cerrar visor / menús | `Esc` |

## Evidencias fotográficas (`assets/evidencias/`)

Coloca tus capturas con los nombres exactos en `assets/evidencias/` para que se muestren automáticamente (y sean ampliables al hacer clic):

| Archivo en `assets/evidencias/` | Escena | Qué mostrar en la captura |
| :--- | :---: | :--- |
| `jira_tablero_scrum.png` | 05 | Tablero Scrum / Backlog de Jira con Sprints 1 y 2 y HUs asignadas. |
| `reuniones_scrum.png` | 05 | Evidencia de reuniones Scrum (Daily / Planning / Review o actas en Drive). |
| `github_ramas_commits.png` | 13 | Repositorio GitHub mostrando ramas (`main`, `develop`, `feature/*`) e historial de commits. |
| `github_pr_protegido.png` | 13 | Pull Request aplicando la plantilla del repo con reglas de protección y aprobaciones. |
| `github_actions_ci_cd.png` | 14 | Pestaña Actions de GitHub mostrando corridas exitosas de CI y CD en verde. |
| `aws_ec2_nginx.png` | 15 | Instancia AWS EC2 / Nginx + Certbot SSL + Docker Compose corriendo en producción. |
| `produccion_health_swagger.png` | 15 | Respuesta de `https://fleetops-telemetria.duckdns.org/health` (`UP`). |
| `produccion_health_swagger_2.png` | 15 | Documentación interactiva Swagger en `https://fleetops-telemetria.duckdns.org/docs`. |
| `github_readme_mit.png` | 16 | `README.md` renderizado en GitHub con badges y archivo `LICENSE` (MIT). |
| `sns_suscripcion_filtro.png` | 23 | Suscripción SNS `fleetops-eventos` → SQS `telemetria-eventos` Confirmada, con entrega sin procesar y filtro por `tipo_evento`. |
| `sonarcloud_dashboard.png` | 16 | Dashboard de SonarCloud (`FleetOpsProyect_grupo_06_Telemetria`) con Quality Gate Passed y cobertura. |
