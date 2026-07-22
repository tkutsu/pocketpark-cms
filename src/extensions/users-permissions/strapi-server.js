/* eslint-disable no-unused-vars */
module.exports = (plugin) => { // extend strapi's plugin backend functionality
  const sanitizeOutput = (user) => { // function to omit private user attrs
    const { password, resetPasswordToken, confirmationToken, ...sanitizedUser } = user;
    return sanitizedUser;
  };

  plugin.controllers.user.me = async (ctx) => {
    const user = await strapi.query('plugin::users-permissions.user').findOne({
      where: { id: ctx.state.user.id },
      populate: {
        fav_observations: true,
        fav_trips: true,
        fav_activities: true,
        fav_places: true,
        observations: true,
        trips: true,
      },
    });
    if (!user) { return ctx.unauthorized(); }
    ctx.body = await sanitizeOutput(user, ctx);
  };

  // plugin.controllers.user.update = async (ctx) => {
  //   const id = ctx.params.id;
  //   const data = ctx.request.body;
  //   const user = await strapi.entityService
  //     .update('plugin::users-permissions.user', id, { data });
  //   return sanitizeOutput(user);
  // };

  plugin.controllers.user.updateMe = async (ctx) => { // new controller, part of the user group
    ctx.params.id = ctx.state.user.id; // extract id from context obj, set it as updated id
    await plugin.controllers.user.update(ctx); // update the user with the extracted id
    return plugin.controllers.user.me(ctx); // return populated user object
  };

  plugin.routes['content-api'].routes.push( // new route
    { method: 'PUT', path: '/users/me', handler: 'user.updateMe' }
  );

  return plugin;
};

// https://github.com/vmalep/be-sbf/blob/master/src/extensions/users-permissions/strapi-server.js
