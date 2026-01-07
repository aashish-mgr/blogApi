const {db} = require('../Db/dbConfig')
const blogs = db.blogs;

const postBlog = async (req,res) => {
    const {blogTitle, blogDescription,blogAuthor} = req.body;
try {
await blogs.create( {
    blogTitle: blogTitle,
    blogDescription: blogDescription,
    blogAuthor: blogAuthor
    })

    res.json({
        "message": "success"
    })
}
catch (err) {
    console.log('something went wrong', err)
}

    
}

const readBlog = async (req,res) => {
    try {
    const data = await blogs.findAll(); //returns array
    res.json({
        data,
        "message": "blog read successfully"
    })
}
catch (err) {
    console.log('something went wrong', err)
}
}

const readOneBlog =  async (req,res) => {
    try {
    const id = req.params.id;
    const data = await blogs.findByPk(id);
    res.json({
        data,
        message: "single blog read successfully"
    })
}
catch (err) {
    console.log('something went wrong', err)
}
}

const deleteBlog = async (req,res) => {
    try {
    const id = req.params.id;
    console.log(id);
    await blogs.destroy({where: {id: id}});
    res.json({
        message: "Blog deleted successfully"
    })
}
catch (err) {
    console.log('something went wrong', err)
}
}

const updateBlog = async (req,res) => {
    const id = req.params.id;
    const {blogTitle, blogDescription,blogAuthor} = req.body;
    try {
    await blogs.update({
        blogTitle,
        blogDescription,
        blogAuthor
    },{
        where: {id}
    })
    res.json({
        message: "blog updated successfully"
    })
}
catch (err) {
    console.log('something went wrong', err)
}
}

module.exports = {postBlog, readBlog, readOneBlog, deleteBlog, updateBlog}