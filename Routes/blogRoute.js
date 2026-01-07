const {postBlog, readBlog, readOneBlog, deleteBlog, updateBlog} = require('../Controller/blogController');

const Router = require('express').Router();

Router.route('/blogs').post(postBlog).get(readBlog);

Router.route('/blogs/:id').get(readOneBlog).delete(deleteBlog).patch(updateBlog);


module.exports = Router;