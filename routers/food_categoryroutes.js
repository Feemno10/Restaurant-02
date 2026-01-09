const express = require('express');
const router = express.Router();
const categoryCtrl = require('../controller/food_categoryctrl');

const { auth ,role } = require('../middleware/auth');

router.use(auth);
router.use(role("restaurant", "admin"));


router.post("/create", categoryCtrl.createCategory);


router.get("/list", categoryCtrl.getCategories);

router.put("/update/:id", categoryCtrl.updateCategory);

router.delete("/:id", categoryCtrl.deleteCategory);

module.exports = router;