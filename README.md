# Study Hub

Base de una aplicación de estudio en TypeScript. Android usa Expo. Windows usa React Native Windows con WinAppSDK y Linux usa React Native GTKX con GTK4. Las tres plataformas comparten el código de `src/`.

## Instalación

Instala Node.js 24 (24.3 o superior dentro de la versión 24).

```sh
npm ci
npm run typecheck
```

## Android

Ejecuta `npm start` y escanea el QR con Expo Go compatible con el SDK 56. Si tienes un emulador Android configurado, usa `npm run android`.

## Windows

En Windows, prepara el entorno según los [requisitos de React Native Windows](https://microsoft.github.io/react-native-windows/docs/rnw-dependencies), que incluyen Visual Studio con las herramientas de C++, el SDK de Windows y PowerShell 7. El proyecto nativo está en `windows/StudyHub.sln`.

```powershell
npm run windows
```

Cierra Metro de Expo antes de iniciar Windows si está usando el puerto 8081. Para compilar y ejecutar la variante Release con el paquete JavaScript incluido, usa `npm run windows:release`.

## Linux

Instala GTK 4.20 o posterior, libadwaita 1.8 o posterior y sus paquetes de desarrollo. En Fedora son `gtk4-devel` y `libadwaita-devel`. En Ubuntu 26.04 son `libgtk-4-dev` y `libadwaita-1-dev`. Consulta la [guía de React Native GTKX](https://itsmepetrov.github.io/react-native-gtkx/docs/guide/installation).

```sh
npm run linux
npm run linux -- --dev --port 8082
```

El primer comando genera el paquete JavaScript y abre la ventana. El segundo activa la recarga en caliente en el puerto 8082 para poder desarrollar Android y Linux a la vez.

## Estructura del proyecto

- `src/App.tsx` reúne las pantallas y es el punto de entrada del código compartido.
- `src/features/home/HomeScreen.tsx` contiene la pantalla inicial. Añade el código de cada funcionalidad en su propia carpeta dentro de `src/features/`.
- `assets/` contiene los recursos que utiliza la configuración de Expo.
- `windows/` contiene la solución de Visual Studio y el proyecto nativo. Conserva estos archivos en Git.
- `src/platforms/` contiene los puntos de entrada de Android, Windows y Linux, que registran la misma aplicación.
- `config/metro/` contiene la configuración específica de Windows. Los archivos que Expo, Metro, React Native CLI y GTKX buscan por nombre permanecen en la raíz.

Expo SDK 56 y React Native Windows 0.85 comparten React Native 0.85. Comprueba qué plataformas admite una dependencia nativa antes de importarla desde el código compartido.
