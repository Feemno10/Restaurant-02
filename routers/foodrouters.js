const express = require('express');
const router = express.Router();
const ctrl = require('../controller/foodctrl');
const upload = require('../middleware/upload');
const {auth , role} = require('../middleware/auth');

router.get("/res/restaurant_id" , ctrl.getFoodbyRes);
router.get('/:id' , ctrl.getFoodByid);      

router.post('/create' , auth , role("admin" , "restaurant") , upload.single("image") , ctrl.createFood);

router.put('/updatefood/:id' , auth , role("admin" , "restaurant") , upload.single("image") , ctrl.updateFood);

router.delete('/:id' , auth , role("admin" , "restaurant") , upload.single("image") , ctrl.deleteFood);

module.exports = router ;