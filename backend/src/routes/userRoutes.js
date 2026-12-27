
const express = require('express');
const router = express.Router();

const {
    getUser,
    getUserById,
    createUser,
    updateUser,
    editUser,
    deleteUser
} = require('../controllers/userController');

router.get('/', getUser);
router.get('/:id', getUserById);

router.post('/', createUser);

router.put('/:id', updateUser);
router.patch('/:id', editUser);

router.delete('/:id', deleteUser);

module.exports = router;
