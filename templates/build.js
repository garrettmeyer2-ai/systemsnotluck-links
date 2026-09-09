// Existing entry point now uses the shared static funnel builder.
import('../scripts/build-funnel.mjs').catch(error => {
  console.error(error);
  process.exitCode = 1;
});
