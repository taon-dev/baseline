import type { EnvOptions } from 'tnp/src';

/**
 * Use taon env:decode
 *
 * and default master password: taon
 *
 */

const env: Partial<EnvOptions> = {
  website: {
    domain: 'baseline.example.domain.com',
    title: 'Baseline',
    useDomain: true,
  },
  config: {
    /**
     * @default 'please-paste-here-microsoft-client-id'
     */
    microsoftClientIdForLogin: '',
    /**
     * @default 'please-paste-here-cloudflare-turnstile-site-key'
     */
    turnstileSiteKey: '',
    /**
     * @default darekf77@gmail.com
     */
    superUsers: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:B7ofF/APe9q2IjLO0O4cEw==:L3sWm2neA5AqD980:BcEzd5TjV3g5Hv9oKit6+fPSOntUOoIlG+bXqwtTyr4jZA==$$$TAON_ENCRYPTED_END$$$`,
    /**
     * @default darekf77@gmail.com
     */
    alwaysAdministrators: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:M4DeB/uNfLYyy/XvEe043g==:bh13CtUANqeNuVd1:Ta30rvOKncOY3V1cKYE2oXssQyXw21teuvyM+nj5UiX7Lw==$$$TAON_ENCRYPTED_END$$$`,
    googleSecret: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:IiQ1s3y1bCIQ+HFHQgc8Fw==:2FuWwxLIbFGc667X:UQQHEhPLyiQKqgT4LzsPRvlLL4C+ZIl3JLIenfXhLb+gKOs9+Cq/RYDns90VyYB6u9ba$$$TAON_ENCRYPTED_END$$$`,
    /**
     * @default 'please-paste-here-cloudflare-google-client-id'
     */
    googleClientId:
      '289576612173-2mh31b67pmq2qdes5jedno9tr1m542es.apps.googleusercontent.com',
    /**
     * @default EXAMPLE_ACCESS_TOKEN_SECRET
     */
    ACCESS_TOKEN_SECRET: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:CN0RaKYmPh+IIpIxdn9nXQ==:+Tx3iqzErIdL8/Rh:+rJ7ZkAqpd3rjJh/HrGJYooh90invTwbba+cEKniwwB4NkvErvbbIAe4iQpgMrvG4jXeYWe+KTGau8v9HadAMzeq2eGXd+ecD/4=$$$TAON_ENCRYPTED_END$$$`,
    /**
     * @default REFRESH_ACCESS_TOKEN_SECRET
     */
    REFRESH_TOKEN_SECRET: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:BKWzD9hFSl8wFnzRDGWTKw==:iusLWbctEN9dhdi4:KgUSsQWruX1jEyZXQUayWC26TTZdhDD6t7pGHJrk6X3SM+2S4xitZZ3N3QYfVKXoCl3+cmR4GqHQhjrxRwRRyHB7FXV6$$$TAON_ENCRYPTED_END$$$`,
    STRIPE_SECRET_KEY: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:cb8TgrC18um6DCLbuw4q8g==:U4ZGfeh85yz9qzwc:6K1Xzs08Ln4UzdWYNVi6uB8steA+cuLZVJ3z+Lh6X23pV298LuxCxIA3XH05d+pWCa2jMzg/oOaK7ICnMuxwU/pjWb8QlG28MrZiNpz3ZgvNyo+IDbkGet9GEWElbeAZag8VIoexSP3jQGrKcTqF0n7AgkoBGeBpX5QD$$$TAON_ENCRYPTED_END$$$`,
    STRIPE_WEBHOOK_KEY: () =>
      `$$$TAON_ENCRYPTED_START$$$v1:600000:pEWZlQFl9j+R1edBqXwhGA==:vbGN/wcVp+vlNQOl:rtBHF+tZmHcmNVF36ngiAaRJbehrwnQEfvvTWX1BCB9SzNPAzLxGGSbjyjq9/Yx6kRmFfh6E$$$TAON_ENCRYPTED_END$$$`,
  },
  loading: {
    preAngularBootstrap: {
      background: '#fdebed',
      loader: { name: 'lds-default' },
    },
  },
};
export default env;
