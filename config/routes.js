/**
 * Route Mappings
 * (sails.config.routes)
 *
 * Your routes tell Sails what to do each time it receives a request.
 *
 * For more information on configuring custom routes, check out:
 * https://sailsjs.com/anatomy/config/routes-js
 */

module.exports.routes = {
    "POST /user" : "UserController.createUser",
    "GET /user/:id" : "UserController.getUser",
    "PUT /user/:id" : "UserController.updateUser",
    "DELETE /user/:id" : "UserController.deleteUser",
    "GET /users" : "UserController.listUsers"
};
