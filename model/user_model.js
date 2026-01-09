const { pool } = require('./conn');

async function checkemail(email) {
    const conn = await pool.getConnection();
    try{
        const rows = await conn.query(
            "SELECT * FROM users WHERE email=?",[email]
        );
        return rows[0] || null;
    }finally{
        conn.release();
    }
};

async function checkid(id) {
    const conn = await pool.getConnection();
    try{
        const rows = await conn.query(
            "SELECT * FROM users WHERE id=?", [id]
        );
        return rows[0] || null;
    }finally{
        conn.release();
    }
};

async function createuser(data) {
  const conn = await pool.getConnection();
  try {
    await conn.query(
      `INSERT INTO users 
       (email, password, first_name, last_name, role, avatar, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        data.email,
        data.password ,   
        data.first_name,
        data.last_name,
        data.role,
        data.avatar,
        data.status
      ]
    );
  } finally {
    conn.release();
  }
}


async function updateuser(id , email , first_name , last_name) {
    const conn = await pool.getConnection();
    try{
        await conn.query(
            "UPDATE users SET email=? , first_name=? , last_name=?  WHERE id=?" ,
        [email , first_name , last_name ,id ]
        );
    }finally{
        conn.release();
    }    
};

async function updatepassword(id, password) {
    const conn = await pool.getConnection();
    try{
        await conn.query(
            "UPDATE users SET password=? WHERE id=?" , [password , id]
        );
    }finally{
        conn.release();
    }
};

async function avatar(id , avatar) {
    const conn = await pool.getConnection();
    try{
        await conn.query(
            "UPDATE users SET avatar=? WHERE id=?",[avatar , id]
        );
    }finally{
        conn.release();
    }   
};

async function updateRole(id , role) {
    const conn = await pool.getConnection();
    try{
        await conn.query(
            "UPDATE users SET role=? WHERE id=?",[role  , id]
        );
    }finally{
        conn.release();
    }
};  

async function updateStatus(id, status) {
    const conn = await pool.getConnection();
    try{
        await conn.query(
            "UPDATE users SET status=? WHERE id=?",[status , id] 
        );
    }finally{
        conn.release();
    }    
};

async function listUser() {
    const conn = await pool.getConnection();
    try{
        const rows = await conn.query(
                `SELECT id , email , first_name , last_name , avatar, role , status  FROM users ORDER BY id ASC`,
        );
        return rows;
    }finally{
        conn.release();
    }
};

async function deleteuser(id) {
    const conn = await pool.getConnection();
    try{
        await conn.query(
            "DELETE FROM users WHERE id=?",[id]
        );
    }finally{
        conn.release();
    }
};

async function updateUserByAdmin(id, data) {
    const conn = await pool.getConnection();
    try {
        await conn.query(
            "UPDATE users SET first_name=?, last_name=?, status=? WHERE id=?",
            [data.first_name, data.last_name, data.status, id]
        );
    } finally {
        conn.release();
    }
}

async function getProfileById(id) {
    const conn = await pool.getConnection();
    try {
        const rows = await conn.query(
            `SELECT 
                email,
                password,
                first_name,
                last_name,
                avatar
             FROM users
             WHERE id=?`,
            [id]
        );
        return rows[0] || null;
    } finally {
        conn.release();
    }
}


module.exports = { checkemail , checkid , createuser , updateuser , updatepassword , updateRole 
    ,updateStatus , updateUserByAdmin , listUser , deleteuser , getProfileById , avatar}