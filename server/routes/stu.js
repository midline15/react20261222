const express = require('express');
const router = express.Router();
const path = require('path');

let connection;
router.setConnection = (conn => connection = conn);

router.get("/", async (req, res) => {
    const { } = req.query;
    try {
        let query = `
            select *
            from stu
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

router.get("/:stuNo", async (req, res) => {
    const { stuNo } = req.params;
    try {
        let query = `
            select *
            from stu
            where stuNo = ${stuNo}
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

router.delete("/:stuNo", async (req, res) => {
    const { stuNo } = req.params;
    try {
        const result = await connection.execute(`
            delete stu
            where stuNo = :stuNo
            `,
            [stuNo],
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