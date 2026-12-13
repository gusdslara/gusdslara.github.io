export const toolIcons: Record<string, string> = {
  Kotlin: '/assets/img/tools/kotlin-logo.png',
  'Jetpack Compose': '/assets/img/tools/jetpackcompose.svg',
  SQLite: '/assets/img/tools/sqlite.svg',
  FFmpeg: '/assets/img/tools/ffmpeg.svg',
  Room: '/assets/img/tools/pic_architecture_components.png',
  Media3: '/assets/img/tools/android.svg',
  GLSL: '/assets/img/tools/opengl.svg',
  Angular: '/assets/img/tools/angular.webp',
  TypeScript: '/assets/img/tools/typescript.png',
  'Node.js': '/assets/img/tools/nodejs.webp',
  Ionic: '/assets/img/tools/ionic.webp',
  Android: '/assets/img/tools/android.webp',
  iOS: '/assets/img/tools/apple.svg',
  Cordova: '/assets/img/tools/cordova.webp',
  MongoDB: '/assets/img/tools/mongodb.webp',
  Stripe: '/assets/img/tools/stripe.webp',
  WebRTC: '/assets/img/tools/webrtc.webp',
  AWS: '/assets/img/tools/aws.webp',
  Flutter: '/assets/img/tools/flutter_logo.svg',
  Dart: '/assets/img/tools/flutter_logo.svg',
  Firebase: '/assets/img/tools/firebase.webp',
  Go: '/assets/img/tools/golang.webp',
  PostgreSQL: '/assets/img/tools/postgres.webp',
  Svelte: '/assets/img/tools/svelte.webp',
  'Three.js': '/assets/img/tools/threejs.webp',
  Qt: '/assets/img/tools/qt.webp',
  TailwindCSS: '/assets/img/tools/tailwind.png',
  WebSocket: '/assets/img/tools/nodejs.webp',
  Unity: '/assets/img/tools/unity.webp',
  Blender: '/assets/img/tools/blender.webp',
  Docker: '/assets/img/tools/docker.webp',
  Azure: '/assets/img/tools/azure.webp',
  PixiJS: '/assets/img/tools/pixijs.webp',
  'Pixi.js': '/assets/img/tools/pixijs.webp',
  Redis: '/assets/img/tools/redis.webp',
  'Spring Boot': '/assets/img/tools/springboot.webp',
  SpringBoot: '/assets/img/tools/springboot.webp',
  Quarkus: '/assets/img/tools/quarkus.webp',
  Python: '/assets/img/tools/python.svg',
  FastAPI: '/assets/img/tools/fastapi.webp',
  Ollama: '/assets/img/tools/ollama.webp',
  gRPC: '/assets/img/tools/grpc.webp',
  '.NET': '/assets/img/tools/dotnet.svg',
  DotNet: '/assets/img/tools/dotnet.svg',
  NodeJS: '/assets/img/tools/nodejs.webp',
  Terraform: '/assets/img/tools/terraform.webp',
  'CI/CD': '/assets/img/tools/github.webp',
  C: '/assets/img/tools/c.webp',
  'C++': '/assets/img/tools/c++.webp',
  Lua: '/assets/img/tools/lua.svg',
  'Wear OS': '/assets/img/tools/android.webp',
  WearOS: '/assets/img/tools/android.webp',
  SDL: '/assets/img/tools/sdl.svg',
  OpenGL: '/assets/img/tools/opengl.svg',
  Tauri: '/assets/img/tools/tauri.webp',
  Rust: '/assets/img/tools/rust.webp'
};

export function getToolIcon(tool: string): string | undefined {
  if (!tool) return undefined;


  if (toolIcons[tool]) return toolIcons[tool];


  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/gi, '');
  const normalized = normalize(tool);

  for (const key of Object.keys(toolIcons)) {
    if (normalize(key) === normalized) return toolIcons[key];
  }

  return undefined;
}


const aliasMapping: Record<string, string> = {
  'Three.js': toolIcons['Three.js'] ?? '/assets/img/tools/threejs.webp',
  ThreeJS: toolIcons['Three.js'] ?? '/assets/img/tools/threejs.webp',
  threejs: toolIcons['Three.js'] ?? '/assets/img/tools/threejs.webp',
  pixijs: toolIcons['PixiJS'] ?? '/assets/img/tools/pixijs.webp',
  'pixi.js': toolIcons['PixiJS'] ?? '/assets/img/tools/pixijs.webp',
  Pixi: toolIcons['PixiJS'] ?? '/assets/img/tools/pixijs.webp'
};

Object.assign(toolIcons, aliasMapping);
