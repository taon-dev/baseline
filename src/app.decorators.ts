//#region imports
import { TaonCmsContentProvider } from '@taon-dev/cms/src';
import { TaonECommerceCartProvider } from '@taon-dev/e-commerce/src';
import { TaonECommerceEntitlementEntity } from '@taon-dev/e-commerce/src';
import { entitlementHasAccess } from '@taon-dev/e-commerce/src';
import { getTaonECommerceProductEffectivePermissions } from '@taon-dev/e-commerce/src';
import { SessionContext_1791132517216_initial } from '@taon-dev/session/src';
import { TaonSessionProvider } from '@taon-dev/session/src';
import {
  TaonAuthContextEntity as TaonAuthContextEntityBase,
  TaonAuthContextHasAccess as TaonAuthContextHasAccessBase,
  TaonSessionCoreAuthorization as TaonSessionCoreAuthorizationBase,
  TaonSessionCoreGroups as TaonSessionCoreGroupsBase,
  TaonSessionCorePermissions as TaonSessionCorePermissionsBase,
  TaonSessionCoreRoles as TaonSessionCoreRolesBase,
  TaonAuthContextRepository as TaonAuthContextRepositoryBase,
} from '@taon-dev/session/src';
import { TaonEntity, TaonRepository } from 'taon/src';
import { TaonProvider, TaonMigration } from 'taon/src';

//#endregion

const DEFAULT_EMAIL = 'darekf77@gmail.com';

//#region taon sesssion providers decorator
@TaonProvider({
  className: 'TaonSessionProvider',
})
export class TaonSessionProviderDecorator extends TaonSessionProvider {
  async _() {
    console.log('Initializing TaonSessionProviderDecorator');

    //#region enable google login
    this.socialLogin.google.enabled = true;
    this.socialLogin.google.googleClientId =
      await ENV_ANGULAR_NODE_APP.config.GOOGLE_LOGIN_CLIENT_ID;

    this.socialLogin.google.googleIosClientId =
      await ENV_ANGULAR_NODE_APP.config.GOOGLE_LOGIN_CLIENT_ID_CAPACITOR_IOS;
    //#endregion

    //#region enable apple login
    this.socialLogin.apple.enabled = true;
    this.socialLogin.apple.appleLoginBundleId =
      await ENV_ANGULAR_NODE_APP.config.APPLE_LOGIN_BUNDLE_ID;

    this.socialLogin.apple.appleLoginServiceId =
      await ENV_ANGULAR_NODE_APP.config.APPLE_LOGIN_SERVICES_ID;

    //#region @backend
    this.socialLogin.apple.appleLoginKeyId =
      await ENV_ANGULAR_NODE_APP.config.APPLE_LOGIN_KEY_ID;

    this.socialLogin.apple.appleLoginTeamId =
      await ENV_ANGULAR_NODE_APP.config.APPLE_LOGIN_TEAM_ID;

    this.socialLogin.apple.appleLoginPrivateKey =
      await ENV_ANGULAR_NODE_APP.config.APPLE_LOGIN_PRIVATE_KEY();
    //#endregion

    //#endregion

    // this.socialLogin.apple.appleClientIdCapacitoriOS =
    //   await ENV_ANGULAR_NODE_APP.config.;

    // TODO this is waiting for emails implementation
    this.linkSocialAccountEmail = true;
    console.log('Link social account by email is enabled');
    //#region @backend
    const googleSecret =
      await ENV_ANGULAR_NODE_APP.config.GOOGLE_LOGIN_SECRET();
    this.socialLogin.google.googleSecret = googleSecret;
    console.log('Google secret is set');
    this.superUsersEmails = [
      ...(
        (await ENV_ANGULAR_NODE_APP.config.TAON_SESSION_SUPER_USERS()) ||
        DEFAULT_EMAIL
      ).split(','),
    ];

    console.log(`active super users  "${this.superUsersEmails.join(',')}" `);

    this.administratorsEmails = [
      ...(
        (await ENV_ANGULAR_NODE_APP.config.TAON_SESSION_ALWAYS_ADMINISTRATORS()) ||
        DEFAULT_EMAIL
      ).split(','),
    ];

    console.log(
      `always administrators'  "${this.administratorsEmails.join(',')}" `,
    );

    this.cookies.ACCESS_TOKEN_SECRET =
      (await ENV_ANGULAR_NODE_APP.config.ACCESS_TOKEN_SECRET()) ||
      'ACCESS_TOKEN_SECRET-is-not-custom';
    console.log('Access token secret is set');
    this.cookies.REFRESH_TOKEN_SECRET =
      (await ENV_ANGULAR_NODE_APP.config.REFRESH_TOKEN_SECRET()) ||
      'REFRESH_TOKEN_SECRET-is-not-custom';
    console.log('Refresh token secret is set');
    //#endregion
    console.log('Cookies secrets are set');
    // console.log('is localhost', this.isLocalhost);

    if (this.isLocalhost) {
      this.login.defaultEmail = DEFAULT_EMAIL;
      this.login.diableLoginByEmail = false;
    } else {
      this.login.diableLoginByEmail = true;
    }
    console.log(
      `Login by email is ${this.login.diableLoginByEmail ? 'disabled' : 'enabled'}`,
    );
    await super._();
    console.log('TaonSessionProviderDecorator initialization complete');
  }
}
//#endregion

//#region taon e-commerce cart providers decorator
@TaonProvider({
  className: 'TaonECommerceCartProvider',
})
export class TaonECommerceCartProviderDecorator extends TaonECommerceCartProvider {
  constructor() {
    super();
  }

  //#region @backend
  async _() {
    this.STRIPE_SECRET_KEY =
      (await ENV_ANGULAR_NODE_APP.config.STRIPE_SECRET_KEY()) ||
      'secret stripe key is undefined';
    console.log('Stripe secret key is set');
    this.STRIPE_WEBHOOK_SECRET_KEY =
      (await ENV_ANGULAR_NODE_APP.config.STRIPE_WEBHOOK_KEY()) ||
      'secret stripe webhook key is undefined';
    console.log('Stripe webhook secret key is set');
  }
  //#endregion
}
//#endregion

//#region authorization decorators

export const TaonSessionCoreGroups = {
  ...TaonSessionCoreGroupsBase,
  Manager: 'manager',
};

export const TaonSessionCoreRoles = {
  ...TaonSessionCoreRolesBase,
  /**
   * Can manage roles and permissions assigned directly to users.
   * Does NOT allow changing user groups.
   */
  PostsManager: 'posts-manager',

  TaonCourseBasicUser: 'taon-course-basic',
  TaonCourseExtendedUser: 'taon-course-extended',
};

export const TaonSessionCorePermissions = {
  ...TaonSessionCorePermissionsBase,
  PermissionToAccessBasicCourse: 'permission-to-access-basic-course',
  PermissionToAccessExtendedCourse: 'permission-to-access-extended-course',
};

export interface TaonSessionCoreAuthorization extends TaonSessionCoreAuthorizationBase {
  groups: typeof TaonSessionCoreGroups;
  roles: typeof TaonSessionCoreRoles;
  permissions: typeof TaonSessionCorePermissions;
}

@TaonEntity<TaonAuthContextEntityDecorator>({
  className: 'TaonAuthContextEntity',
  createTable: false,
})
export class TaonAuthContextEntityDecorator extends TaonAuthContextEntityBase {
  declare snapshoot: Partial<TaonAuthContextHasAccessDecorator>;

  // @ts-ignore
  get hasAccess(): TaonAuthContextHasAccessDecorator {
    return this.injectClass<
      TaonAuthContextHasAccessDecorator,
      [TaonAuthContextEntityDecorator]
    >(TaonAuthContextHasAccessDecorator as any, this) as any;
  }
}

export class TaonAuthContextHasAccessDecorator extends TaonAuthContextHasAccessBase {
  // @ts-ignore
  declare protected context: TaonAuthContextEntityDecorator;

  get toManagePosts(): boolean {
    //#region @browserFunc
    return !!this.context.snapshoot.toManagePosts;
    //#endregion
    //#region @websqlFunc
    return (
      this.context.isSuperUser ||
      this.context.isInGroup(TaonSessionCoreGroups.Administrator) ||
      this.context.hasRole(TaonSessionCoreRoles.PostsManager)
    );
    //#endregion
  }
}

@TaonRepository({
  className: 'TaonAuthContextRepository',
})
export class TaonAuthContextRepositoryDecorator extends TaonAuthContextRepositoryBase<
  TaonSessionCoreAuthorization,
  // @ts-ignore
  TaonAuthContextEntityDecorator
> {
  // @ts-ignore
  entityClassResolveFn = () => TaonAuthContextEntityDecorator;

  public override async getContext(
    userId?: number | string,
    sessionId?: number | string,
    returnEmptyContext = false,
  ): Promise<TaonAuthContextEntityDecorator> {
    //#region @websqlFunc

    const context = await super.getContext(
      userId!,
      sessionId!,
      returnEmptyContext,
    );
    if (!userId) {
      return context;
    }
    const entitlements = await this.ctx.connection
      .getRepository(TaonECommerceEntitlementEntity)
      .find({
        where: { userId: Number(userId) },
        relations: {
          product: {
            permissions: { permission: true },
            cmsContent: { permissions: true },
          },
        },
      });
    const purchasedPermissions = entitlements
      .filter(entitlement => entitlementHasAccess(entitlement))
      .flatMap(entitlement =>
        getTaonECommerceProductEffectivePermissions(entitlement.product),
      )
      .map(
        permission =>
          permission.code as TaonSessionCoreAuthorization['permissions'][keyof TaonSessionCoreAuthorization['permissions']],
      );
    context.permissions = [
      ...new Set([...context.permissions, ...purchasedPermissions]),
    ];
    return context;
    //#endregion
  }
}

@TaonMigration({
  className: 'SessionContext_1791132517217_initial_decorator',
})
export class SessionContext_1791132517217_initial_decorator extends SessionContext_1791132517216_initial {
  protected async persistTree(): Promise<void> {
    //#region @websqlFunc

    console.info(`Migrating CUSTOM authorization`);

    await this.taonAuthContextRepository.persistTree({
      authorization: {
        groups: TaonSessionCoreGroups,
        roles: TaonSessionCoreRoles,
        permissions: TaonSessionCorePermissions,
      },

      tree: {
        groupAndRoles: {
          // Administrators receive all core administrative roles.
          [TaonSessionCoreGroups.Administrator]: '*',

          // Normal customers receive no administrative roles by default.
          [TaonSessionCoreGroups.Customers]: [],
          [TaonSessionCoreGroups.Manager]: [TaonSessionCoreRoles.PostsManager],
        },

        rolesAndPermissions: {
          [TaonSessionCoreRoles.AuthorizationManager]: [
            TaonSessionCorePermissions.ViewUsers,
            TaonSessionCorePermissions.ViewUserAuthorization,
            TaonSessionCorePermissions.ManageUserRoles,
            TaonSessionCorePermissions.ManageUserPermissions,
          ],
          [TaonSessionCoreRoles.PostsManager]: [],
          [TaonSessionCoreRoles.TaonCourseBasicUser]: [
            TaonSessionCorePermissions.PermissionToAccessBasicCourse,
          ],
          [TaonSessionCoreRoles.TaonCourseExtendedUser]: [
            TaonSessionCorePermissions.PermissionToAccessExtendedCourse,
          ],
          [TaonSessionCoreRoles.UserManager]: [
            TaonSessionCorePermissions.ViewUsers,
            TaonSessionCorePermissions.ManageUsers,
            TaonSessionCorePermissions.ViewSessions,
            TaonSessionCorePermissions.RevokeSessions,
          ],
        },
      },
    });
    //#endregion
  }
}

//#endregion

//#region cms decorators
@TaonProvider({
  className: 'TaonCmsContentProvider',
})
export class TaonCmsContentProviderDecorator extends TaonCmsContentProvider {
  async _(): Promise<void> {
    console.log('Initializing TaonCmsContentProviderDecorator');
    this.siteName = await ENV_ANGULAR_NODE_APP.website.title;
    console.log(`Site name set to: ${this.siteName}`);
    this.requiredSlugs = [
      'shorts',
      'timetable',
      'taon-basic',
      'taon-basic-priv',
      'taon-extended',
      'taon-extended-priv',
    ];
    console.log(`Required slugs set to: ${this.requiredSlugs.join(', ')}`);
    await super._();
    console.log('TaonCmsContentProviderDecorator initialization complete');
  }
}
//#endregion
