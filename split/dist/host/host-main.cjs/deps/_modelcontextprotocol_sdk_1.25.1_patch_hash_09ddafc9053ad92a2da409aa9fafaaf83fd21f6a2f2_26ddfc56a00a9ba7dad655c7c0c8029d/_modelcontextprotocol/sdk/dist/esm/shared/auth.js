// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@modelcontextprotocol+sdk@1.25.1_patch_hash=09ddafc9053ad92a2da409aa9fafaaf83fd21f6a2f2_26ddfc56a00a9ba7dad655c7c0c8029d/node_modules/@modelcontextprotocol/sdk/dist/esm/shared/auth.js
var SafeUrlSchema2, OAuthProtectedResourceMetadataSchema2, OAuthMetadataSchema2, OpenIdProviderMetadataSchema2, OpenIdProviderDiscoveryMetadataSchema2, OAuthTokensSchema2, OAuthErrorResponseSchema2, OptionalSafeUrlSchema2, OAuthClientMetadataSchema2, OAuthClientInformationSchema2, OAuthClientInformationFullSchema2, OAuthClientRegistrationErrorSchema2, OAuthTokenRevocationRequestSchema2;
var init_auth4 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@modelcontextprotocol+sdk@1.25.1_patch_hash=09ddafc9053ad92a2da409aa9fafaaf83fd21f6a2f2_26ddfc56a00a9ba7dad655c7c0c8029d/node_modules/@modelcontextprotocol/sdk/dist/esm/shared/auth.js"() {
    init_v42();
    SafeUrlSchema2 = url2().superRefine((val, ctx) => {
      if (!URL.canParse(val)) {
        ctx.addIssue({
          code: ZodIssueCode3.custom,
          message: "URL must be parseable",
          fatal: true
        });
        return NEVER3;
      }
    }).refine((url3) => {
      const u2 = new URL(url3);
      return u2.protocol !== "javascript:" && u2.protocol !== "data:" && u2.protocol !== "vbscript:";
    }, { message: "URL cannot use javascript:, data:, or vbscript: scheme" });
    OAuthProtectedResourceMetadataSchema2 = looseObject2({
      resource: string5().url(),
      authorization_servers: array2(SafeUrlSchema2).optional(),
      jwks_uri: string5().url().optional(),
      scopes_supported: array2(string5()).optional(),
      bearer_methods_supported: array2(string5()).optional(),
      resource_signing_alg_values_supported: array2(string5()).optional(),
      resource_name: string5().optional(),
      resource_documentation: string5().optional(),
      resource_policy_uri: string5().url().optional(),
      resource_tos_uri: string5().url().optional(),
      tls_client_certificate_bound_access_tokens: boolean5().optional(),
      authorization_details_types_supported: array2(string5()).optional(),
      dpop_signing_alg_values_supported: array2(string5()).optional(),
      dpop_bound_access_tokens_required: boolean5().optional()
    });
    OAuthMetadataSchema2 = looseObject2({
      issuer: string5(),
      authorization_endpoint: SafeUrlSchema2,
      token_endpoint: SafeUrlSchema2,
      registration_endpoint: SafeUrlSchema2.optional(),
      scopes_supported: array2(string5()).optional(),
      response_types_supported: array2(string5()),
      response_modes_supported: array2(string5()).optional(),
      grant_types_supported: array2(string5()).optional(),
      token_endpoint_auth_methods_supported: array2(string5()).optional(),
      token_endpoint_auth_signing_alg_values_supported: array2(string5()).optional(),
      service_documentation: SafeUrlSchema2.optional(),
      revocation_endpoint: SafeUrlSchema2.optional(),
      revocation_endpoint_auth_methods_supported: array2(string5()).optional(),
      revocation_endpoint_auth_signing_alg_values_supported: array2(string5()).optional(),
      introspection_endpoint: string5().optional(),
      introspection_endpoint_auth_methods_supported: array2(string5()).optional(),
      introspection_endpoint_auth_signing_alg_values_supported: array2(string5()).optional(),
      code_challenge_methods_supported: array2(string5()).optional(),
      client_id_metadata_document_supported: boolean5().optional()
    });
    OpenIdProviderMetadataSchema2 = looseObject2({
      issuer: string5(),
      authorization_endpoint: SafeUrlSchema2,
      token_endpoint: SafeUrlSchema2,
      userinfo_endpoint: SafeUrlSchema2.optional(),
      jwks_uri: SafeUrlSchema2,
      registration_endpoint: SafeUrlSchema2.optional(),
      scopes_supported: array2(string5()).optional(),
      response_types_supported: array2(string5()),
      response_modes_supported: array2(string5()).optional(),
      grant_types_supported: array2(string5()).optional(),
      acr_values_supported: array2(string5()).optional(),
      subject_types_supported: array2(string5()),
      id_token_signing_alg_values_supported: array2(string5()),
      id_token_encryption_alg_values_supported: array2(string5()).optional(),
      id_token_encryption_enc_values_supported: array2(string5()).optional(),
      userinfo_signing_alg_values_supported: array2(string5()).optional(),
      userinfo_encryption_alg_values_supported: array2(string5()).optional(),
      userinfo_encryption_enc_values_supported: array2(string5()).optional(),
      request_object_signing_alg_values_supported: array2(string5()).optional(),
      request_object_encryption_alg_values_supported: array2(string5()).optional(),
      request_object_encryption_enc_values_supported: array2(string5()).optional(),
      token_endpoint_auth_methods_supported: array2(string5()).optional(),
      token_endpoint_auth_signing_alg_values_supported: array2(string5()).optional(),
      display_values_supported: array2(string5()).optional(),
      claim_types_supported: array2(string5()).optional(),
      claims_supported: array2(string5()).optional(),
      service_documentation: string5().optional(),
      claims_locales_supported: array2(string5()).optional(),
      ui_locales_supported: array2(string5()).optional(),
      claims_parameter_supported: boolean5().optional(),
      request_parameter_supported: boolean5().optional(),
      request_uri_parameter_supported: boolean5().optional(),
      require_request_uri_registration: boolean5().optional(),
      op_policy_uri: SafeUrlSchema2.optional(),
      op_tos_uri: SafeUrlSchema2.optional(),
      client_id_metadata_document_supported: boolean5().optional()
    });
    OpenIdProviderDiscoveryMetadataSchema2 = object3({
      ...OpenIdProviderMetadataSchema2.shape,
      ...OAuthMetadataSchema2.pick({
        code_challenge_methods_supported: true
      }).shape
    });
    OAuthTokensSchema2 = object3({
      access_token: string5(),
      id_token: string5().optional(),
      // Optional for OAuth 2.1, but necessary in OpenID Connect
      token_type: string5(),
      expires_in: coerce_exports2.number().optional(),
      scope: string5().optional(),
      refresh_token: string5().optional()
    }).strip();
    OAuthErrorResponseSchema2 = object3({
      error: string5(),
      error_description: string5().optional(),
      error_uri: string5().optional()
    });
    OptionalSafeUrlSchema2 = SafeUrlSchema2.optional().or(literal2("").transform(() => void 0));
    OAuthClientMetadataSchema2 = object3({
      redirect_uris: array2(SafeUrlSchema2),
      token_endpoint_auth_method: string5().optional(),
      grant_types: array2(string5()).optional(),
      response_types: array2(string5()).optional(),
      client_name: string5().optional(),
      client_uri: SafeUrlSchema2.optional(),
      logo_uri: OptionalSafeUrlSchema2,
      scope: string5().optional(),
      contacts: array2(string5()).optional(),
      tos_uri: OptionalSafeUrlSchema2,
      policy_uri: string5().optional(),
      jwks_uri: SafeUrlSchema2.optional(),
      jwks: any2().optional(),
      software_id: string5().optional(),
      software_version: string5().optional(),
      software_statement: string5().optional()
    }).strip();
    OAuthClientInformationSchema2 = object3({
      client_id: string5(),
      client_secret: string5().optional(),
      client_id_issued_at: number5().optional(),
      client_secret_expires_at: number5().optional()
    }).strip();
    OAuthClientInformationFullSchema2 = OAuthClientMetadataSchema2.merge(OAuthClientInformationSchema2);
    OAuthClientRegistrationErrorSchema2 = object3({
      error: string5(),
      error_description: string5().optional()
    }).strip();
    OAuthTokenRevocationRequestSchema2 = object3({
      token: string5(),
      token_type_hint: string5().optional()
    }).strip();
  }
});

