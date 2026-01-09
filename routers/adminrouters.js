const express = require('express');
const router = express.Router();
const ctrl = require('../controller/adminctrl');
const { auth , role } = require('../middleware/auth');

router.use(auth , role("admin"));

router.put('/updateprofile/:id  ' , ctrl.updateProfile);
router.put('/updatepass' , ctrl.changePassword);

router.put('/updateuser/:id', ctrl.updateUserByAdmin);


router.post('/create' , ctrl.createUserByAdmin);
router.put('/approve/:id', ctrl.approveUser);
router.put('/banned/:id', ctrl.banUser);

router.put('/role/:id', ctrl.updateUserRole);

router.delete('/:id', auth, role('admin'), ctrl.deleteUserByAdmin);
router.get('/listuser' , ctrl.listUse);

module.exports = router