# Probar TidesOfWarfare en el móvil

Esta vista previa ejecuta el cliente web de tu propia rama de GitHub. No
necesita levantar un servidor de partidas: el modo individual crea un
`LocalServer` dentro del navegador y procesa los turnos en el cliente.

## Abrir la vista previa

1. Abre el repositorio `NoxleyDev/TidesOfWarfare` en GitHub.
2. En la rama `singleplayer-local-mode`, abre **Code → Codespaces**.
3. Crea un Codespace nuevo usando esa rama.
4. La primera preparación instala Node.js y las dependencias del proyecto.
5. Cuando aparezca el puerto **9000** en la pestaña **Ports**, pulsa **Open in Browser**.
6. En la página que se abre, entra en el modo individual y crea una partida.

El puerto está configurado como privado: solo se puede abrir con una sesión
autorizada de GitHub. No publiques el puerto ni compartas el enlace con otras
personas.

## Qué ejecuta y qué no

- Vite sirve el cliente y los recursos de esta rama.
- La simulación de una partida individual se ejecuta en el navegador.
- No se inicia el servidor multijugador ni los workers de juego remotos.
- Esta es una vista previa del estado actual del código, no todavía el modo
  completamente desconectado: algunas funciones del menú y de la cuenta
  siguen usando servicios de OpenFront. La siguiente etapa separará esas
  dependencias del modo local.

Si el puerto no aparece, abre la terminal del Codespace y ejecuta:

```bash
bash .devcontainer/start-preview.sh
```

Para consultar el registro del cliente:

```bash
cat /tmp/tidesofwarfare-vite.log
```
