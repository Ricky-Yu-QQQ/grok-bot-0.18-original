// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/firebase/firebase.js
var INTEGRATION_NAME44 = "Firebase";
var config4 = {
  firestoreSpanCreationHook: (span) => {
    addOriginToSpan2(span, "auto.firebase.otel.firestore");
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "db.query");
  }
};
var instrumentFirebase = generateInstrumentOnce(INTEGRATION_NAME44, () => new FirebaseInstrumentation(config4));
var _firebaseIntegration = (() => {
  return {
    name: INTEGRATION_NAME44,
    setupOnce() {
      instrumentFirebase();
    }
  };
});
var firebaseIntegration = defineIntegration(_firebaseIntegration);

