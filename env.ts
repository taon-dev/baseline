import type { EnvOptions, EnvOptionsRequiredKeys } from 'tnp/src';

/**
 * Use taon env:encode to encode raw variables.
 *
 * Dynamic defaults use exec(...) when resetting the environment.
 * Encode generated secrets before committing the file.
 */
const env = {
  website: {
    domain: 'only-puppies.dev.taon',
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
    ANDROID_RELEASE_KEYSTORE_BASE64: () =>
      '$$$TAON_ENCRYPTED_START$$$v1:60000:YS0wF/tCVJj9fCG8fKQ70w==:OVMXL7NOH5581Y33:n4ZTRocNHpdT53G7KdzcRBxV7ag2+Xwhe7cD8w5TH2blRmIPH2ZxfBtG71IEQOOZhzlr7N33bqT6zB5J5YkDm7lcz8v1xn8BBcYJWuT1HnJ8DVWzlTMiAfQBVVpwR1GBcIi659bqKAcWbDoShkCW6JeNM1Hl6I03Legk03yssMShZkr5chaTZbTnTfrdMsm6PhG+utuLT/TZPJvnrevLN8XR1AYAl+YG8Fa1Y0poo+uuSpJHjPUOcUxnNgSmbWPNcI7x07OQ2JC2zlBPJoWqauNQ/7lFNiT4KvktNLx2MRI6nSsPy/DMT6LsgWpT6txa7UQDLPxnV2cXUU3HqdxLiqYw2PVjaZb/ovv/ybyt2L2dZyOBSkU+FNB1wmlCj/PpNys4+HZIBzr5U2dYkHADPXaz2ZxaZ+EIf395tgBxPLsqoxLPfWs8XaHnhG8hIah+ZjZGMfy6eTmXaH5xoSKcrTCoxaUIupCBKyDB1xRkw94koRAH9VUdoCGn+TtqcqsBKpcl4y6EqPO4lWrlW+Wwd+snVVq1IoY6uVviEPWHMeDWjEOzeQC+qLhjtMpOFjfoSt0WN1M06RoTaxpV/yfVgTxQ846UW3U7VZDeBz6IZAzPicq7mklPjcT8wknOaZhAT7acQG9OY3U0DUbeA4ZsfBZfHNTwPJ1+0MdP9+KKOX2OtlrTc0d4IJ2t/5ebhpxZXLWVxbISt6pc7LAGxvxArjv/P4kkmiaqAaMk+Iu3Iml773qbnA1xWJ7A29Z7Rn5r/QPflNoK009+/6JtrIreZumKdsKWszz5lPbH74RRdi+qsUbBa+mmyXcmRAqm41mgGJ6n4iS0xW7ZxYTGYrF0v0ihgUI0xlrxEqB0bWmYDfNDz+zG2EB2rMb+FkuAa4NLbwNuvL2tkfYHOyz9z/OHTCOqOlPUcDyaMhQxaBqRQGZJmo2we1NhChQlYzhrygOBTt0n4Sh3U2IOnvkc1LHetV1AperwR3J1oHr3L/YD398Rp9wTX4neDM7uxEnH7qWhWrMOKTFaj6hxew/6GTCagFDgvPap2o7Rl3yweWgCY6WYA1l9IyehGKPjZL3XhoYto1fKUwLpMnsfm9R5dJhoPhxYraQUDoxaWOlP5aOHwlEaIPFaAYX32soGgcujVqnEndhVQYNqaECH9YX404pjDRuB81y15Vv9ff8BhI3k6u4vfn5BqPR9Ve7T1eZE3E1hRxIR6u9fD60oZ3iFu67GurSgNHGnlfPRs88PBV6kTMzuZsRXmm08uEgXqXhc+9RDVZf+WzqJhBfMibg+wwIRDzinzRvbrVvhqYxo3jVTyeap6RAHxItSRQWbw07csrc7tWBTG/xOFse+dm939j+KlkCZw8vZaL/TD+yxrXgSiUjGKNhF8FrGg0bcmH4QXwBTZHHQH3k2DxmQXTsCh7DcPc8GRmWwST64giepgVWXmel0WQtG3z7rc0jJsB7cXPuL2pcEgPFKKvPAYtdAAygqfQQpD5pd4GSmbW+xODp3s9J0kYlbbwtEkSvCl0tA0kFIB80DEdeQRY1e6a6nY6gP9eFTsI1OZQmVQzFpllWPESBBZW4qq05jPLtESrpzoV179/y3Is4ZnTxOLlbrohIwKPNbmWq4Rm9IosYTnLaIjCNrc8W7zSnUynnaDx0wdil+uKnxzCR+u7clcPLJA/GxjjPUzUiQ8tgCocRPK04YnPDaai6jm4tTZgq3tHiub1uxkwxLWYy2OWDoiSSqmJTtULYVagHygX7R4lx6qBoVbc5R3PqloTIDydTQejrnxt9HHE7bRtN6vjClzZeCAt+4UNfN00TOx/f0bwWOTvLzKeFavz61Fv7lRhfeJBVWzfz5RUmmlsbP4Y4H+tA7OMcJVPRMza1JX2E5McFZug6D6Mu8cpLyDX541Dv9qT834AXxcyaGAlJeSfh0QX0eu360aqvIYU1hSq/o6U4NiOs9i1GzK9h1vJXj43ef9mszoIZ4RrCBrM/epkqlTBkpNbTTVGm4O9FYdkEZZAuy9UJe/hdMuG0HfF40s4sgPUoY7TRTLdx4ADfO3ru8X7XX6FFfBwpz9Xyl+AXxAiOG2lAPOA6/HTOOP7UNMFP0PvoWIIiEFpZQXbF/+uFAz1pde6ptty1RwkQk3XExL+TiZNIAw/5sklvuE2OHi6vGBr+Mhg0duOmpb3gAxzXttTWj1gh+peV6WGJMomYUxpYOQ5QVh8yYAY+2e/L8IJ5XMuBTdko+UwyaNLCno5aL8lRGnv+1UybkghRRmjHV8kPqDc3KdVfx5i9oH5MtTwqQ9bSJiYa/M0jsATeKUChDVtSrM5kpdElMnS9+Ie9Ev1h46DamLxFXyGz2gZ8JtleZAbC8n75yXMEylOyq+7J+6JQjOQYxMzHNaqpjp1SxESPAtwIMHjlWKOBFuhCMAOx664udK+Uo+qSqNN2CbBC4d8Kfr2W4zMqCE8ucuTdVPa7gKYyiNUNt9GooqTFBgqOKjXua6FMQ2zCQeYHYxn75CZdTdmzakxylY4eK3qMJAV57rB7OhDY4YJFNiPEy8RzQ8nWSVwqzBcF+QN4WXTul6VvTsiwObMvEgw2T0y7YqZqL7+SQrs/3bN4PUuLtbD0qjdNupx7O9IfP9/VXamsed8yVcXzuTs6yRRkHJuFh6GImho46foMUnDheS2c2+Gf211DrJGI+AkNsJcsnxdKhqVbbXWvxePJi/DsDRDkS8CqyQ0QAfvJUkULgsI4rb+XDlkbb2w+/0bt8Qj0I5axSJ+/tlNmsjXGhlXWtLeXnX46EQOLjsw9oqVXKFE3tGfH3aetGZLnSyY4Q0wIflsaMhqV0U00UcGya7UHs8vFeEdd3ziEzAktD2hAMP3VVusGqaxSk1nD6cV8LkZvFSZ/qMGwIA6oX5zdJc5QDTfVTOAREqBFfrNU7Bsgc9ilwbQLdzQvQp1u7uqPpIBoYDS2kGEmdD6WmMUnmj643Nt4uvxtiMg2OQJqmF6NqXecvbv2ARgmrb96ij1Sj3OoKK7bcv35Cl+g62W/ME/Kvj4CFQ38e/Is09WmySafEizuOB+v5myJEbP6qL3U/qq+ea2HTM4Qg0EM58RWcLpq4sJ2p1U+/JV1FqE0/FJvRt9T0dwcZ5PaXJqeaHcsuwVEEVJ5ioHhaxgCmqbfY3bUn/ye1nWi9rVWi9g8Al+6ZhFaFOFF0xapHuPLv+LsCW4WnQPioVErHuEJQrLWs8JoD3z3X9xcz+KUowbXOTuBFPsiE++B2UZ/NvfJC7DehUeZ4sCMlY82j6qCFLMgvgdU3KeKsh5fOO8QH9CWNUbn/0Uu1U545IfQF42tkn19dsJrIfBH2mJkNns3jp7QKmfq2Y++OQo789/6GlfOBzFxCb3h9h0/IYf3X874MtekwkT2DnMfL4dA/D/dGdWlcalwHqNeeXEBXm83u8luG5mzz/KpbfK6XHftnzaZALNgRluk11jSDkV6ym7TYGH8P1rcXz5gKFtfFiaw64WS4NxTzjfImDnmgi51c64ILkqp5ZN5FZyNwS68bb19UgXDHC5gScmWTXkMPl3Z3W2c1nOMI7c0OomWvhaAYRaJeja11SQm6Dq7V5FXLO0tPXY4w0W9EpCiCM1Fd57Iy7iD5E5vsGT4s+StQ091pasAStnX5b7sNGfdTKOZPeW+GymK+NanmxxmN/GzbGLd5zIam+DcjeY5WSk8St/AwDONFcagmSJzTXahcrTK3DntsanHmQ+/cDz0yr7asDcnGXOBY2kCy+mK16w8q735vK4XiISF1WO9hdixOzLJxySW3fOpzGw9JJa846AEqCHtAyP8tTUy4wwuu6jnk04b00dxH5br5IyiFKn7O4P8p+yUt1lnT349OjTqWxgw1lpfbY3A7gXXuZy/hfZsLgOkp3pdAhR5FVtBfUIF4NtrlGc3qifrdWoEL/xRSbOJe+r16l+AMeOH2jEWCsu323u6BG3l+6WfWrIXFcE/vsgUtvbohddI+UVZ70+Q+geReLCPX1wv2F/2P2Jr47dDcKlE/FNnLI7e4O/FyMsPTXtC5sTEen2TzSevtdx3Is5bzmfRd6ONFasw+F+RjC42OBbcPDgf7FqbzP/bFLZG+pak/I4Y6KHQVT8uDpba/vh4sdlJBalddEbNyKOXkKYM/uPuz7Og5e/GNmQhul3xbv5qKhVAceyHcXQ6qxLUxv/PP2EzRSRi2st3bUhBS/gyNuILDASUgnqD5lBVMm2DlKmeipDBKhkAXhrQxjLLiGmdfiO80zjc6qXJx1/0feOP74xGq24AlqJeVYxjfpT+zdqIFD+z36TjczdwrGtwUIT8zs9NyBh86Wbr0Nygmt+fTD6st2qoDQzB6rhOv0+gZuW51s2FTApAokcy2mtAPCOE+ehPAs1GyZB7vLw/Taop1p3OQ+kl7kmY/2nCzaFsg+NfDyfj466csdFEtwCCBrBbBbL7fVY7bp4onKyO7nKG+JAVTMpDYpRCeJ7ny6e6WfGO1BSpeyB8DcKiGycPIkHohGQLWjfhpqX72Fqec+l0Rg9UCcowdyYHEu5Jqlw22lK9di7n83Bfz8TTyxOvCxG4tf7UFxfW/Kft9MPcBMk3e0/jOhMUe1ZekUQ41F5LZKnTvaPVRld9nqg793pf3BjL1Xw==$$$TAON_ENCRYPTED_END$$$',

    /**
     * Password matching the existing upload keystore.
     *
     * @default ''
     */
    ANDROID_RELEASE_KEYSTORE_PASSWORD: () =>
      '$$$TAON_ENCRYPTED_START$$$v1:60000:ZVenEKSlIvQhsjCMJPepYQ==:5omfQkKO3BpZa6Y+:ebRwuVilLcmZl2iQlJGQSSomihfzOJrc3+jPYkUF5DLaG/Ffj/6b1xOSxgUiY9FCKjQBJawgjvTtWirAywPMxN4Gv6T6FzMQe85ChJa/BAE=$$$TAON_ENCRYPTED_END$$$',

    /**
     * Alias of the private key inside the upload keystore.
     *
     * @default 'upload'
     */
    ANDROID_RELEASE_KEYSTORE_ALIAS: () =>
      '$$$TAON_ENCRYPTED_START$$$v1:60000:+tU4lnibiT52JJJBx2veHA==:iBwFc3ruR6ghxezH:1bpUZRpbfrXhgBNvPOgxKVd2eyv5MQ==$$$TAON_ENCRYPTED_END$$$',

    /**
     * Password matching the private key inside the upload keystore.
     * With PKCS12, normally use the same password as the keystore.
     *
     * @default ''
     */
    ANDROID_RELEASE_KEYSTORE_ALIAS_PASSWORD: () =>
      '$$$TAON_ENCRYPTED_START$$$v1:60000:WGI9n1WMlY4tz34W701ogg==:oNvsf9c19kVAHb7k:VKlhltiiQMCr0OEN0lZhrN29krBFpIaN3CzWbL+fJwETgJXk+qqjt0rVXF/IGtpMYRX/s34F6NyQiRDzwC1MObO76r5M2D0fv9QOrr5XUiE=$$$TAON_ENCRYPTED_END$$$',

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
