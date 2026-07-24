const express = require('express');
const router = express.Router();
const verify = require("../Middleware/authMiddleware");
const validator = require('../Middleware/validator');

const {getAlltodos, addTodos,updateTodos , deleteTodos} = require('../Controllers/TodoControllers');



router.get('/',getAlltodos)
router.post('/' ,verify,validator, addTodos)
router.put ('/:id',verify,updateTodos)
router.delete('/:id',verify, deleteTodos)



module.exports = router 