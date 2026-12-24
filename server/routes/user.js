const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const path = require('path');

let connection;
router.setConnection = (conn => connection = conn);

const saltRounds = 10;

router.post('/login', async (req, res) => {
    const { userId, pwd } = req.body;
    try {
        let query = `
        select *
        from tbl_user
        where 
            userid = '${userId}'
        `

        const result = await connection.execute(query);
        const columnNames = result.metaData.map(column => column.name);
        // 쿼리 결과를 JSON 형태로 변환
        const rows = result.rows.map(row => {
            // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환
            const obj = {};
            columnNames.forEach((columnName, index) => {
                obj[columnName] = row[index];
            });
            return obj;
        });


        let message = "";
        let loginResult = false;

        if (rows.length > 0) {
            if (await bcrypt.compare(pwd, rows[0].PWD)) {
                message = rows[0].NAME + "님 환영합니다.";
                loginResult = true;
            } else {
                message = "비밀번호를 확인해라";
            }
        } else {
            message = "없는 아이디";
        }

        res.json({
            result: loginResult,
            message: message
        });
    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).send('Error executing query');
    }
});

router.post('/join', async (req, res) => {
    const { userId, pwd, userName, gender } = req.body;

    const hashPwd = await bcrypt.hash(pwd, saltRounds);

    try {
        await connection.execute(
            `INSERT INTO tbl_user (USERID, PWD, NAME, GENDER, STATUS) VALUES(:userId, :hashPwd, :userName, :gender, 'C')`,
            [userId, hashPwd, userName, gender],
            { autoCommit: true }
        );
        res.json({
            result: "success"
        });
    } catch (error) {
        console.error('Error executing delete', error);
        res.status(500).send('Error executing delete');
    }
});

router.post('/check', async (req, res) => {
    const { userId } = req.body;
    try {
        let query = `
        select *
        from tbl_user
        where 
            userid = '${userId}'
        `

        const result = await connection.execute(query);
        const columnNames = result.metaData.map(column => column.name);
        // 쿼리 결과를 JSON 형태로 변환
        const rows = result.rows.map(row => {
            // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환
            const obj = {};
            columnNames.forEach((columnName, index) => {
                obj[columnName] = row[index];
            });
            return obj;
        });


        let message = "";
        let checkResult = true;

        if (rows.length > 0) {
            message = "중복임";
            checkResult = false;
        } else {
            message = "없는 아이디";
        }

        res.json({
            result: checkResult,
            message: message
        });
    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).send('Error executing query');
    }
});

router.get("/", async (req, res) => {
    const {} = req.query;

    try {
        let query = `
            select *
            from tbl_user
        `;
        const result = await connection.execute(query);
        const columnNames = result.metaData.map(column => column.name);
        // 쿼리 결과를 JSON 형태로 변환
        const rows = result.rows.map(row => {
            // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환
            const obj = {};
            columnNames.forEach((columnName, index) => {
                obj[columnName] = row[index];
            });
            return obj;
        });

        res.json({
            success: true,
            list: rows
        });
    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).json({
            success: false,
            message: 'Error executing query',
        });
    }
});

router.get("/:userId", async (req, res) => {
    const { userId } = req.params;
    try {
        let query = `
            select *
            from tbl_user
            where userId = '${userId}'
        `
        const result = await connection.execute(query);
        const columnNames = result.metaData.map(column => column.name);
        // 쿼리 결과를 JSON 형태로 변환
        const rows = result.rows.map(row => {
            // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환
            const obj = {};
            columnNames.forEach((columnName, index) => {
                obj[columnName] = row[index];
            });
            return obj;
        });

        let success = true;

        if (rows.length < 1){
            success = false;
        }

            res.json({
                success,
                info: rows[0]
            });
    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).json({
            success: false,
            message: 'Error executing query',
        });
    }
});

router.post("/", async (req, res) => {
    const { } = req.body;
    try {

    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).json({
            success: false,
            message: 'Error executing query',
        });
    }
});

router.put("/:stuNo", async (req, res) => {
    const { } = req.params;
    const { } = req.body;
    try {

    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).json({
            success: false,
            message: 'Error executing query',
        });
    }
});

router.delete("/:userId", async (req, res) => {
    const { userId } = req.params;
    try {
        const result = await connection.execute(`
            delete tbl_user
            where userId = :userId
            `,
            [userId],
            {autoCommit : true}
        );
        res.json({
            success : true,
            message : "삭제됨" 
        })
    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).json({
            success: false,
            message: 'Error executing query',
        });
    }
});

module.exports = router;