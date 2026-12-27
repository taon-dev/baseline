import type { EnvOptions, EnvOptionsRequiredKeys } from 'tnp/src';

/**
 * Use taon env:encode to encode raw variables.
 *
 * Dynamic defaults use exec(...) when resetting the environment.
 * Encode generated secrets before committing the file.
 */
const env = {
  website: {
    domain: 'only-puppies.taon.dev',
    title: 'Only Puppies',
    useDomain: true,
  },
  config: {
    MY_CUSTOM_KEY: '',

    //#region cloudflare

    /**
     * Public Cloudflare Turnstile site key from the Cloudflare dashboard.
     *
     * @default ''
     */
    CLOUDFLARE_TURNSTILE_SITE_KEY: '',

    //#endregion

    //#region taon session

    /**
     * Microsoft OAuth application (client) ID.
     *
     * @default ''
     */
    MICROSOFT_LOGIN_CLIENT_ID: '',

    /**
     * Comma-separated superuser email addresses.
     *
     * @default darekf77@gmail.com
     */
    TAON_SESSION_SUPER_USERS: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:/SZBjPdB8tZt9Y2z2ouuiA==:h8OPq/myXnZy0+KS:Bwx9U3vhD5Upl1o0H3Bs2gAIhNrB7sST2B3vyMFaIntoog==$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Comma-separated email addresses of permanent administrators.
     *
     * @default darekf77@gmail.com
     */
    TAON_SESSION_ALWAYS_ADMINISTRATORS: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:i6fDd3mVy779k8W/Z3/jaQ==:zhmPSpgU21NiR3aL:28fdESNKzWqw/T4Kj+2+9xKQiCSdgsK5fI3QCEUPOx4wuw==$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Google OAuth client secret from Google Cloud Console.
     *
     * @default ''
     */
    GOOGLE_LOGIN_SECRET: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:aTOYUBefX+wtjDHkZBJb+w==:1aYbAb9dw+tOENfn:mHd1KoeAJr+lrxPkg2TzeOO+8daBfa/4wa8v1t6lTm90iI38y5QPb40CFtoarD3uQwsj$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Public Google OAuth client ID from Google Cloud Console.
     *
     * @default ''
     */
    GOOGLE_LOGIN_CLIENT_ID:
      '289576612173-2mh31b67pmq2qdes5jedno9tr1m542es.apps.googleusercontent.com',

    GOOGLE_LOGIN_CLIENT_ID_CAPACITOR_ANDROID:
      '289576612173-pf7lp2hc37v5a3t2of95ueb63b08f82r.apps.googleusercontent.com',

    GOOGLE_LOGIN_CLIENT_ID_CAPACITOR_IOS:
      '289576612173-ud7fq8euq5fm2oofqne5g7qumpjh3vi4.apps.googleusercontent.com',

    APPLE_LOGIN_SERVICES_ID: 'dev.taon.onlypuppies.web',
    APPLE_LOGIN_BUNDLE_ID: 'com.domain.example.baseline',
    APPLE_LOGIN_KEY_ID: '9UTZ8TWUUG',
    APPLE_LOGIN_TEAM_ID: '8GTEXE9TMA',
    APPLE_LOGIN_PRIVATE_KEY: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:qNO7+A536VX8aRvjIogzgA==:eCzuhaBwXeeGNz8X:5UtBL1SL5bDe/LFLE5Kj11a7UlW6fB5XW4xpDp1LazcMLYPdFl1WtXxfqj8mIJUaVPbOmPZ22dGcx3BqiHhhPEEzHE1UWun+1I0lbpKKO5Et5XzJCTCf4eYi4aIGgeoO4VzIVUpU+oS/X1gUJSGGTcJe96BuY8i8gxdMEHPVbvmY/e/1yvOyP3PO/pcgppPGv0qudmPxTvP4Hl4IDIniPNpFq145U1RYbRtch4gBNakj3EsPsNMfs4PCpr36SuhufKFle7urxz/aDBqwYGm1HnActozeSulD1VKmgVDocMeoxJwoAFhqjau987pyo57rxWc86u5TD7vgQzO389+Lrtc17iY+VOJtO9b9TNybTCoo$$$TAON_ENCRYPTED_END$$$`,
    /**
     * Cryptographically secure 256-bit access-token signing secret.
     *
     * @default exec('crypto.randomBytes(32).toString("hex")')
     */
    ACCESS_TOKEN_SECRET: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:iuld2srRG/YjgXOvQsejhw==:+KgqyMtcJ2mDHKAz:KqigW8K11vQZYJDcHbKfdVN5SLHhHCcsIV99MjSzdmZx9tVrEG+jMbngObj2ZsyDPIHUn1HIf8v+l0Vv+xdgmizIz/gmaDYQQcg=$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Independent cryptographically secure 512-bit refresh-token signing secret.
     *
     * @default exec('crypto.randomBytes(64).toString("hex")')
     */
    REFRESH_TOKEN_SECRET: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:R60+iu2JQpy9dgwYl81SSw==:lRFSJPpQKXE49Uvb:TBi87cHZaaiDZ37Ec6uhVCZpZVRmnZOs9NUhBNHkslMdLsRo4xYalDqcwFTK/UY+1AZ9JYj7p6dQhPv4z+yoJT2QEwRA$$$TAON_ENCRYPTED_END$$$`,

    //#endregion

    //#region stripe

    /**
     * Stripe secret API key from the Stripe dashboard.
     *
     * @default ''
     */
    STRIPE_SECRET_KEY: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:GkcHiqzrv8qsKH32ydNSgw==:8ZO5Tn26TYl9A8g5:fFwdG7zptzLpsoZ5CzgHyQQ6FKlOJpcTAqun1QIBsGuzq8tCM3hvuuhl6fsMI78GE2q4jJQtuYBbV2AnfNHzH6gaKkpKIMcFKWpsCb7vCy1n9QslBJb6Nld5R9q9mT2UvR9neuMG7xPjUolG7qNqG2DJ3g3HYrLL8hRY$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Stripe webhook signing secret for the configured webhook endpoint.
     *
     * @default ''
     */
    STRIPE_WEBHOOK_KEY: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:9gZ7kbSsrCDVzZUPBfOapQ==:QEos7xX7sEFzfyvn:EqZsH+9w8L4cE9l23OYSri8L4naGFtLiw99ryNrzck1ld9HRV8bQemwZrrQ2lD1VJZqL7xqs$$$TAON_ENCRYPTED_END$$$`,

    //#endregion

    //#region android

    //#region android / signing

    /**
     * Base64-encoded upload keystore (.p12, .jks or .keystore).
     *
     * @default ''
     */
    ANDROID_RELEASE_KEYSTORE_BASE64: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:N43kD67V+AP/luI2aIgQMQ==:zgMlD84gaAmh19ze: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$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Password matching the existing upload keystore.
     *
     * @default ''
     */
    ANDROID_RELEASE_KEYSTORE_PASSWORD: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:b2hZD5FOU11jGQFmOOVbvg==:LQ4/GzIqf/GiIp61:pueR7aEj1saouP8xTN2uhKTPhDkQDVSr8Qe4ZzyZmtahDuMedVLQtRLBhXngHugMdYAttk5mDhxANb4Nypl6IqSUjPvAniVHj811tiOKl7A=$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Alias of the private key inside the upload keystore.
     *
     * @default 'upload'
     */
    ANDROID_RELEASE_KEYSTORE_ALIAS: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:IoXYPpCtbGH5JRyDd0flxg==:lpaEP+71SQ7yOYpD:jvD4HecKQeN9CQla2HUtLAeayF72Lg==$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Password matching the private key inside the upload keystore.
     * With PKCS12, normally use the same password as the keystore.
     *
     * @default ''
     */
    ANDROID_RELEASE_KEYSTORE_ALIAS_PASSWORD: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:fd9EjG4tytff1yMZVyZ8gA==:IHR4Oy5UqqVC5C1Z:Lur6EsSoIgzFnbgnQ1maxco14E0EyZ8c1B/Kp5k0nL3AxcKykB/Vhy9k82NTlbKwuqHaP18FO6M5PXRswahnP4qh81qGH8WGLWFRZi6oq+w=$$$TAON_ENCRYPTED_END$$$`,

    //#endregion

    //#region android / Play deployment

    /**
     * Google Play service account JSON content.
     * Required only for automated publishing.
     *
     * @default ''
     */
    ANDROID_GOOGLE_PLAY_SERVICE_ACCOUNT_JSON: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:qGke0KQO74QtuSqILeNq6A==:9zhqh52SxnKXu5Ac:FXqVN+683Gjm5VnhuDAnBw==$$$TAON_ENCRYPTED_END$$$`,

    //#endregion

    //#endregion

    //#region ios

    //#region ios / signing

    /**
     * Apple Developer Team ID.
     *
     * @default ''
     */
    IOS_RELEASE_TEAM_ID: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:sLvonwaS2guJLDzcxghTNw==:7KTInVBClygEUcT4:dJIDBEvnx9QDW2vrM+QxLw==$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Base64-encoded Apple Distribution certificate (.p12).
     *
     * @default ''
     */
    IOS_RELEASE_CERTIFICATE_BASE64: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:EX8t3sG6VqCPvhomBcNA4w==:h6I6X/3AmsuaGPoA:RKrA92lDisMMfDy8F5uizw==$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Password matching the existing .p12 certificate.
     *
     * @default ''
     */
    IOS_RELEASE_CERTIFICATE_PASSWORD: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:otz9qJoxfhmCo0gx79y2uA==:hN0rmDC+ijaMINUC:2sCmZfgFbb+nR8+ewjDAWg==$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Base64-encoded App Store provisioning profile (.mobileprovision).
     *
     * @default ''
     */
    IOS_RELEASE_PROVISIONING_PROFILE_BASE64: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:hrriM/HO+bXusgQzUq8FJA==:FoOVQzVMBbnc9Hdh:WHGZciiW7fArNSyhoAtSVw==$$$TAON_ENCRYPTED_END$$$`,

    //#endregion

    //#region ios / deployment

    /**
     * App Store Connect API key ID.
     *
     * @default ''
     */
    IOS_APP_STORE_CONNECT_KEY_ID: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:oi8xrBLlzbDnpLwvt3dijQ==:ZpFxv+FBF+yyyoIC:y3aXKP3faUOBlhmH7dCN0Q==$$$TAON_ENCRYPTED_END$$$`,

    /**
     * App Store Connect API issuer ID.
     *
     * @default ''
     */
    IOS_APP_STORE_CONNECT_ISSUER_ID: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:0K9VN73FxfRLMI0K8ktZfQ==:uxrZpADpHIz/lbIF:x3WvQ5H+76D2bEUn6vH6Dw==$$$TAON_ENCRYPTED_END$$$`,

    /**
     * App Store Connect API private key (.p8 file content).
     *
     * @default ''
     */
    IOS_APP_STORE_CONNECT_PRIVATE_KEY: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:60000:8NFKEGNHLlqlpJvdC+rcKQ==:3xQ5sNPN/UeymXqa:PApbtjMJTUZ8jBcGqyXOLQ==$$$TAON_ENCRYPTED_END$$$`,

    //#endregion

    //#endregion
  },
  loading: {
    preAngularBootstrap: {
      // background: '#fdebed',
      loader: { name: 'lds-heart', color: 'pink' },
    },
  },
  build: {},
} satisfies Partial<EnvOptions<EnvOptionsRequiredKeysDecorator>>;

export interface EnvOptionsRequiredKeysDecorator extends EnvOptionsRequiredKeys {
  MY_CUSTOM_KEY: string;
}

export default env;
