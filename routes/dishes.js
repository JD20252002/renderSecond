require('dotenv').config()//added. attempt.
var express = require('express');
var router = express.Router();
var bodyParser = require('body-parser')
var jsonParser = bodyParser.json()
var db = require("../models");
var DishService = require("../services/dishService")
var dishService = new DishService(db)

router.get('/', async function(req, res, next) {
  let dishes=await dishService.get()
  let jsonDishes = JSON.stringify(dishes)  
  console.log(dishes[0].Name)
  // console.log(jsonDishes[0]+jsonDishes[1]+jsonDishes[2]+jsonDishes[3])
  res.render('dishes', {dishes:dishes, title: 'These are the available dishes'});
});

router.post('/', async (req, res, next) => {
  let { name, country, details } = req.body;
  // console.log("This reached the router: "+details)
  let result = await dishService.create(name, country, details);
  res.status(200).json({message: 'Dish successfully added',result:result});
});

router.get('/:dishname', async (req, res, next) => {
  let dishname = req.params.dishname;
  console.log(dishname)    
  let result = await dishService.getAll(dishname);
  console.log(result)
  res.status(200).json(result);
});

router.delete('/', async (req, res, next) => {
  let name  = req.body.name;
  console.log("This reached the router: "+name)
  let result = await dishService.deleteDish(name);
  res.status(200).json({message: 'Dish successfully deleted',result:result});
});

module.exports = router;

