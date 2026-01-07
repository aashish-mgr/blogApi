const blogModel = (sequelize,Datatypes) => {
   const Blog = sequelize.define('blog', {
        blogTitle: {
            type: Datatypes.STRING,
            allowNull: false,
        
        },
        blogDescription: {
            type: Datatypes.STRING,
            allowNull: false
        },
        blogAuthor: {
            type: Datatypes.STRING,
            allowNull: false
        },
        
    
    })
  return Blog;
}

module.exports = blogModel;