# Study Hub 1.0

Base de una aplicación de estudio en TypeScript. Android usa Expo. Windows usa React Native Windows con WinAppSDK y Linux usa React Native GTKX con GTK4. Las tres plataformas comparten el código de `src/`.

Puedes crear, editar, completar, reabrir y borrar tareas, deshacer el último borrado y consultar el progreso. La lista se mantiene durante la sesión. Para recuperarla después de cerrar la app, abre **Copia de tareas**, genera el texto y guárdalo fuera de Study Hub. Al importarlo, sus tareas se añaden a la lista actual.

## Instalación

Después de instalar las dependencias con `npm ci`, ejecuta `make check` con GNU Make para comprobar los tipos de las tres plataformas sin iniciar un emulador.

Instala Node.js 24 (24.3 o superior dentro de la versión 24).

```sh
npm ci
npm run typecheck
```

## Android

Ejecuta `npm start` y escanea el QR con Expo Go compatible con el SDK 56. Si tienes un emulador Android configurado, usa `npm run android`.

Para compilar un APK instalable con Expo Build, inicia sesión y vincula el proyecto con tu cuenta de Expo la primera vez.

```sh
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
```

Descarga el APK desde el enlace que devuelve la compilación. Para Google Play, sustituye `preview` por `production` para generar un AAB. Para compilar y probar en local con Android Studio, el SDK de Android y un dispositivo o emulador conectado, usa `npx expo run:android --variant release`. [Documentación de Expo sobre APK](https://docs.expo.dev/build-reference/apk/) · [Compilación local](https://docs.expo.dev/guides/local-app-development/)

## Windows

En Windows, prepara el entorno según los [requisitos de React Native Windows](https://microsoft.github.io/react-native-windows/docs/rnw-dependencies), que incluyen Visual Studio con las herramientas de C++, el SDK de Windows y PowerShell 7. El proyecto nativo está en `windows/StudyHub.sln`.

```powershell
npm run windows
```

Cierra Metro de Expo antes de iniciar Windows si está usando el puerto 8081. Para compilar y ejecutar la variante Release con el paquete JavaScript incluido, usa `npm run windows:release`.

Para generar un paquete de distribución, abre `windows/StudyHub.sln` en Visual Studio, selecciona **Release** y la arquitectura de destino, y usa **Crear paquetes de aplicación** desde el proyecto `StudyHub.Package`. Elige el certificado de firma y la carpeta de salida en el asistente. Para instalar el paquete fuera de Microsoft Store, el equipo de destino debe confiar en ese certificado. [Guía de compilación de React Native Windows](https://microsoft.github.io/react-native-windows/docs/getting-started/#building-a-standalone-react-native-windows-app)

## Linux

Instala GTK 4.20 o posterior, libadwaita 1.8 o posterior y sus paquetes de desarrollo. En Fedora son `gtk4-devel` y `libadwaita-devel`. En Ubuntu 26.04 son `libgtk-4-dev` y `libadwaita-1-dev`. Consulta la [guía de React Native GTKX](https://itsmepetrov.github.io/react-native-gtkx/docs/guide/installation).

```sh
npm run linux
npm run linux -- --dev --port 8082
```

El primer comando genera el paquete JavaScript y abre la ventana. El segundo activa la recarga en caliente en el puerto 8082 para poder desarrollar Android y Linux a la vez.

Para generar un ejecutable de distribución en Linux, ejecuta primero `npm run linux` una vez desde esa instalación de dependencias para que GTKX genere sus enlaces nativos. Cierra la ventana y ejecuta:

```sh
npm run linux:build
./dist/study-hub
```

El ejecutable incluye Node.js y se compila para la arquitectura del equipo de compilación. El equipo de destino necesita las bibliotecas GTK4 y libadwaita. La primera compilación puede descargar `postject`. [Guía de empaquetado de React Native GTKX](https://github.com/itsmepetrov/react-native-gtkx/blob/main/docs/guide/packaging.md)

## Estructura del proyecto

- `src/App.tsx` reúne las pantallas y es el punto de entrada del código compartido.
- `src/features/home/HomeScreen.tsx` contiene la pantalla inicial. Añade el código de cada funcionalidad en su propia carpeta dentro de `src/features/`.
- `assets/` contiene los recursos que utiliza la configuración de Expo.
- `windows/` contiene la solución de Visual Studio y el proyecto nativo. Conserva estos archivos en Git.
- `src/platforms/` contiene los puntos de entrada de Android, Windows y Linux, que registran la misma aplicación.
- `config/metro/` contiene la configuración específica de Windows. Los archivos que Expo, Metro, React Native CLI y GTKX buscan por nombre permanecen en la raíz.

Expo SDK 56 y React Native Windows 0.85 comparten React Native 0.85. Comprueba qué plataformas admite una dependencia nativa antes de importarla desde el código compartido.
