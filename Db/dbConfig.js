const {Sequelize,DataTypes, Model} = require('sequelize');
DATABASE_URL="postgresql://postgres.mepnlrietdrogxtszztq:Ash0984888%23%40@aws-1-ap-northeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true"
const blogModel = require('./Model/blogModel');

const sequelize = new Sequelize(DATABASE_URL, {
    dialect: 'postgres',
    protocol: 'postgres',
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    }});

    const db = {
    Sequelize: Sequelize,
    sequelize: sequelize,
    DataTypes: DataTypes,
    Model: Model,
    blogs: blogModel(sequelize,DataTypes)
    }

    

    const connectDb = async () => {
        try{
            await sequelize.authenticate();
            console.log("Database connected sucessfully");
        }
        catch (err) {
            console.log("Database not connected",err);
        }
    }

    module.exports = {sequelize, connectDb,db};