const bcrypt = require('bcrypt');
const User = require('../model/user_model');

exports.updateProfile = async (req,res)=>{
    try{
        const { email , first_name , last_name} = req.body;
        const id = req.params.id;

        if(!email || !first_name || !last_name){
            return res.status(400).json ({ message : "กรอกข้อมูลไม่ครบ"});
        }
        await User.updateuser(id , email , first_name , last_name );
        res.json ({ success : true  , message : "แก้ไขข้อมูลไม่สำเร็จ"});
    } catch(err){
        res.status(500).json ({ message : "แก้ไขข้อมูลไม่สำเร็จ"});
    }
};

exports.changePassword = async (req,res)=>{
    try{
        const { pasword }  = req.body;
        const id = req.params.id;

        const hash = await bcrypt.hash(pasword , 10);
        await User.updatepassword(id , hash)

        res.json({ success : true , message : "เปลี่ยนรหัสผ่านสำเร็จ"});
    }catch(err){
        res.status(500).json ({ message : "เปลี่ยนรหัสผ่านไม่สำเร็จ"});
    }
};

exports.createUserByAdmin = async (req, res) => {
  try {
    const { email, password, first_name, last_name, role } = req.body;

    if (!email || !password || !first_name || !last_name || !role) {
      return res.status(400).json({ message: "ข้อมูลไม่ครบ" });
    }

    if (!["customer", "restaurant", "rider"].includes(role)) {
      return res.status(400).json({ message: "role ไม่ถูกต้อง" });
    }

    const exist = await User.checkemail(email);
    if (exist) {
      return res.status(400).json({ message: "Email ถูกใช้แล้ว" });
    }

    const hash = await bcrypt.hash(password, 10);

    const userId = await User.createuser({
      email,
      password: hash,
      first_name,
      last_name,
      role,
      avatar: "/uploads/default-avatar.png",
      status: role === "customer" ? "approved" : "pending"
    });

    res.status(201).json({
      success: true,
      message: "สร้างผู้ใช้งานสำเร็จ",
      user_id: userId
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "สร้างผู้ใช้งานไม่สำเร็จ" });
  }
};


exports.approveUser = async (req,res)=>{
    try{
        const { id } = req.params;
        await User.updateStatus(id , 'approved');

        res.json ({ success : true , message : "อนุมัติผู้ใช้งานสำเร็จ"});
    }catch(err){
        res.status(500).json ({ message : "อนุมัติผู้ใช้งานไม่สำเร็จ"});
    }
};

exports.banUser = async (req,res)=>{
    try{
        const { id } = req.params;
        await User.updateStatus(id , 'banned') ;

        res.json ({ success : true , message : "ระงับผู้ใช้งานสำเร็จ"});
    }catch(err){
        res.status(500).json ({ message : "ระงับผู้ใข้งานไม่สำเร็จ"});
    }
};

exports.listUse = async (req,res) =>{
    try{
        const users = await User.listUser();
        res.json({ success : true , message : users});
    }catch(err){
   console.error('LIST USERS ERROR:', err);
        res.status(500).json({ message: 'ไม่สามารถดึงข้อมูลผู้ใช้งานได้' });
    }
};

exports.updateUserByAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, status } = req.body;

    if (req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'ไม่มีสิทธิ์เข้าถึง' });
    }

    if (!first_name || !last_name || !status) {
      return res.status(400).json({ success: false, message: 'กรุณากรอกชื่อ นามสกุล และสถานะ' });
    }

    await User.updateUserByAdmin(id, { first_name, last_name, status });

    res.json({ success: true, message: 'แก้ไขผู้ใช้งานสำเร็จ' });
  } catch (error) {
    console.error('UPDATE USER ERROR:', error);
    res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาดจากเซิร์ฟเวอร์' });
  }
};

exports.deleteUserByAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    // ตรวจสอบสิทธิ์ admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'ไม่มีสิทธิ์เข้าถึง'
      });
    }

    // ตรวจสอบว่าผู้ใช้มีอยู่จริงหรือไม่
    const user = await User.checkid(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'ไม่พบผู้ใช้งาน'
      });
    }

    // ลบผู้ใช้
    await User.deleteuser(id);

    res.json({
      success: true,
      message: 'ลบผู้ใช้งานสำเร็จ'
    });
  } catch (error) {
    console.error('DELETE USER ERROR:', error);
    res.status(500).json({
      success: false,
      message: 'เกิดข้อผิดพลาดจากเซิร์ฟเวอร์'
    });
  }
};

exports.updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    // ตรวจสอบสิทธิ์ admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'ไม่มีสิทธิ์เข้าถึง'
      });
    }

    // ตรวจสอบ role ว่า valid หรือไม่
    const validRoles = ['admin', 'customer', 'restaurant', 'rider'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Role ไม่ถูกต้อง'
      });
    }

    // ตรวจสอบว่าผู้ใช้มีอยู่จริง
    const user = await User.checkid(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'ไม่พบผู้ใช้งาน'
      });
    }

    // อัปเดต role
    await User.updateRole(id, role);

    res.json({
      success: true,
      message: `เปลี่ยน role ของผู้ใช้เป็น ${role} สำเร็จ`
    });
  } catch (error) {
    console.error('UPDATE USER ROLE ERROR:', error);
    res.status(500).json({
      success: false,
      message: 'เกิดข้อผิดพลาดจากเซิร์ฟเวอร์'
    });
  }
};