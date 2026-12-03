import { createApp } from './app.js';

const port = Number(process.env.PORT) || 8080;
const server = createApp().listen(port, () => {
  console.log(`argocd-demo listening on :${port} (version ${process.env.APP_VERSION || 'dev'})`);
});

// Kubernetes sends SIGTERM before killing a pod: finish in-flight requests, then exit.
for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => {
    console.log(`${sig} received, shutting down`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10_000).unref();
  });
}
