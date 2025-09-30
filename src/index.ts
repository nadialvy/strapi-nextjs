export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) { },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    // Set up permissions for public access to API
    try {
      const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
        where: { type: 'public' },
      });

      if (publicRole) {
        // Define permissions to enable
        const permissionsToEnable = [
          { controller: 'article', action: 'find' },
          { controller: 'article', action: 'findOne' },
          { controller: 'category', action: 'find' },
          { controller: 'category', action: 'findOne' },
          { controller: 'author', action: 'find' },
          { controller: 'author', action: 'findOne' },
          { controller: 'global', action: 'find' },
          { controller: 'global', action: 'findOne' },
          { controller: 'about', action: 'find' },
          { controller: 'about', action: 'findOne' },
        ];

        // Enable each permission
        for (const permission of permissionsToEnable) {
          try {
            await strapi.db.query('plugin::users-permissions.permission').updateMany({
              where: {
                role: publicRole.id,
                action: `api::${permission.controller}.${permission.controller}.${permission.action}`,
              },
              data: { enabled: true },
            });

            strapi.log.info(`✓ Enabled public access for ${permission.controller}.${permission.action}`);
          } catch (error) {
            strapi.log.warn(`Could not enable permission for ${permission.controller}.${permission.action}:`, error.message);
          }
        }

        strapi.log.info('🚀 Public API permissions have been configured automatically!');
      }
    } catch (error) {
      strapi.log.error('Failed to configure permissions:', error);
    }
  },
};