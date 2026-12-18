import type { EnvOptions, EnvOptionsRequiredKeys } from 'tnp/src';

/**
 * Use taon env:encode to encode raw variables.
 *
 * Dynamic defaults use exec(...) when resetting the environment.
 * Encode generated secrets before committing the file.
 */
const env = {
  website: {
    domain: 'baseline.example.domain.com',
    title: 'Baseline',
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
      `$$$TAON_ENCRYPTED_START$$$v1:600000:B7ofF/APe9q2IjLO0O4cEw==:L3sWm2neA5AqD980:BcEzd5TjV3g5Hv9oKit6+fPSOntUOoIlG+bXqwtTyr4jZA==$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Comma-separated email addresses of permanent administrators.
     *
     * @default darekf77@gmail.com
     */
    TAON_SESSION_ALWAYS_ADMINISTRATORS: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:M4DeB/uNfLYyy/XvEe043g==:bh13CtUANqeNuVd1:Ta30rvOKncOY3V1cKYE2oXssQyXw21teuvyM+nj5UiX7Lw==$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Google OAuth client secret from Google Cloud Console.
     *
     * @default ''
     */
    GOOGLE_LOGIN_SECRET: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:IiQ1s3y1bCIQ+HFHQgc8Fw==:2FuWwxLIbFGc667X:UQQHEhPLyiQKqgT4LzsPRvlLL4C+ZIl3JLIenfXhLb+gKOs9+Cq/RYDns90VyYB6u9ba$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Public Google OAuth client ID from Google Cloud Console.
     *
     * @default ''
     */
    GOOGLE_LOGIN_CLIENT_ID:
      '289576612173-2mh31b67pmq2qdes5jedno9tr1m542es.apps.googleusercontent.com',

    /**
     * Cryptographically secure 256-bit access-token signing secret.
     *
     * @default exec('crypto.randomBytes(32).toString("hex")')
     */
    ACCESS_TOKEN_SECRET: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:CN0RaKYmPh+IIpIxdn9nXQ==:+Tx3iqzErIdL8/Rh:+rJ7ZkAqpd3rjJh/HrGJYooh90invTwbba+cEKniwwB4NkvErvbbIAe4iQpgMrvG4jXeYWe+KTGau8v9HadAMzeq2eGXd+ecD/4=$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Independent cryptographically secure 512-bit refresh-token signing secret.
     *
     * @default exec('crypto.randomBytes(64).toString("hex")')
     */
    REFRESH_TOKEN_SECRET: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:BKWzD9hFSl8wFnzRDGWTKw==:iusLWbctEN9dhdi4:KgUSsQWruX1jEyZXQUayWC26TTZdhDD6t7pGHJrk6X3SM+2S4xitZZ3N3QYfVKXoCl3+cmR4GqHQhjrxRwRRyHB7FXV6$$$TAON_ENCRYPTED_END$$$`,

    //#endregion

    //#region stripe

    /**
     * Stripe secret API key from the Stripe dashboard.
     *
     * @default ''
     */
    STRIPE_SECRET_KEY: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:cb8TgrC18um6DCLbuw4q8g==:U4ZGfeh85yz9qzwc:6K1Xzs08Ln4UzdWYNVi6uB8steA+cuLZVJ3z+Lh6X23pV298LuxCxIA3XH05d+pWCa2jMzg/oOaK7ICnMuxwU/pjWb8QlG28MrZiNpz3ZgvNyo+IDbkGet9GEWElbeAZag8VIoexSP3jQGrKcTqF0n7AgkoBGeBpX5QD$$$TAON_ENCRYPTED_END$$$`,

    /**
     * Stripe webhook signing secret for the configured webhook endpoint.
     *
     * @default ''
     */
    STRIPE_WEBHOOK_KEY: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:pEWZlQFl9j+R1edBqXwhGA==:vbGN/wcVp+vlNQOl:rtBHF+tZmHcmNVF36ngiAaRJbehrwnQEfvvTWX1BCB9SzNPAzLxGGSbjyjq9/Yx6kRmFfh6E$$$TAON_ENCRYPTED_END$$$`,

    //#endregion

    //#region android

    //#region android / signing

    /**
     * Base64-encoded upload keystore (.p12, .jks or .keystore).
     *
     * @default ''
     */
    ANDROID_RELEASE_KEYSTORE_BASE64: () => '',

    /**
     * Password matching the existing upload keystore.
     *
     * @default ''
     */
    ANDROID_RELEASE_KEYSTORE_PASSWORD: () => '',

    /**
     * Alias of the private key inside the upload keystore.
     *
     * @default 'upload'
     */
    ANDROID_RELEASE_KEYSTORE_ALIAS: () => '',

    /**
     * Password matching the private key inside the upload keystore.
     * With PKCS12, normally use the same password as the keystore.
     *
     * @default ''
     */
    ANDROID_RELEASE_KEYSTORE_ALIAS_PASSWORD: () => '',

    //#endregion

    //#region android / Play deployment

    /**
     * Google Play service account JSON content.
     * Required only for automated publishing.
     *
     * @default ''
     */
    ANDROID_GOOGLE_PLAY_SERVICE_ACCOUNT_JSON: () => '',

    //#endregion

    //#endregion

    //#region ios

    //#region ios / signing

    /**
     * Apple Developer Team ID.
     *
     * @default ''
     */
    IOS_RELEASE_TEAM_ID: () => '',

    /**
     * Base64-encoded Apple Distribution certificate (.p12).
     *
     * @default ''
     */
    IOS_RELEASE_CERTIFICATE_BASE64: () => '',

    /**
     * Password matching the existing .p12 certificate.
     *
     * @default ''
     */
    IOS_RELEASE_CERTIFICATE_PASSWORD: () => '',

    /**
     * Base64-encoded App Store provisioning profile (.mobileprovision).
     *
     * @default ''
     */
    IOS_RELEASE_PROVISIONING_PROFILE_BASE64: () => '',

    //#endregion

    //#region ios / deployment

    /**
     * App Store Connect API key ID.
     *
     * @default ''
     */
    IOS_APP_STORE_CONNECT_KEY_ID: () => '',

    /**
     * App Store Connect API issuer ID.
     *
     * @default ''
     */
    IOS_APP_STORE_CONNECT_ISSUER_ID: () => '',

    /**
     * App Store Connect API private key (.p8 file content).
     *
     * @default ''
     */
    IOS_APP_STORE_CONNECT_PRIVATE_KEY: () => '',

    //#endregion

    //#endregion
  },
  loading: {
    preAngularBootstrap: {
      background: '#fdebed',
      loader: { name: 'lds-default' },
    },
  },
  build: {},
} satisfies Partial<EnvOptions<EnvOptionsRequiredKeysDecorator>>;

export interface EnvOptionsRequiredKeysDecorator extends EnvOptionsRequiredKeys {
  MY_CUSTOM_KEY: string;
}

export default env;
