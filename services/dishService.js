const { sequelize } = require("../models");
const { QueryTypes } = require('sequelize');
class DishService {
    constructor(db) {
        this.client = db.sequelize;
        this.Dish = db.Dish
    }
    //Create a dish using raw SQL
    async create(name, country, details) {
        try{
        const dishes=await this.Dish.create({
        // await this.Dish.create({
            Name:name, 
            Country: country, 
            Details: details
        })
            
        return dishes 
        }
        catch(err){
            console.log(err+" No duplicate entries allowed")
        }
    }
  
    async get() {
        const dishes = await this.Dish.findAll()
        // console.log('service file: '+dishes)
        return dishes
    }

    async getAll(dishname) {
        const dishes = await this.Dish.findAll({
            where: {Name: dishname}
        })
        // console.log('service file: '+dishes)
        return dishes
    }

    async deleteDish(dishname) {
        const dishes = await this.Dish.destroy({
            where: {Name: dishname}
        })
        // console.log('service file: '+dishes)
        return
    }

}

// async getOne(catId) {
//         return this.Category.findOne({
//             where: {id: catId}
//         }).catch(function (err){
//             console.log(err)
//         })
//     }

module.exports = DishService;