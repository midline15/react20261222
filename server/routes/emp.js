const express = require('express');
const router = express.Router();
// const { autoCommit } = require('oracledb');
// const jwtAuthentication = require('../middleware/jwtAuthentication');
// const limiter = require('../middleware/rate-limit')

let connection;
router.setConnection = (conn => connection = conn);

router.get("/", async (req, res) => {
    const { } = req.query;
    try {
        let query = `
        SELECT *
        from emp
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
            success : false,
            message:'Error executing query',
        });
    }
});

router.get("/job-list", async (req, res) => {
    const { } = req.query;
    try {
        let query = `
        SELECT distinct job
        from emp
        `;
        
        const result = await connection.execute(query);
        const rows = result.rows.map(row => {
            return row[0];
        });
        res.json({
            success: true,
            list: rows
        });
    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).json({
            success : false,
            message:'Error executing query',
        });
    }
});

router.get("/:empNo", async (req, res) => {
    const { empNo } = req.params;
    try {
        const result = await connection.execute(`
            SELECT 
                *
            FROM emp 
            where empno = :empNo
            `,
            [empNo]);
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
            info: rows[0]
        });
    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).json({
            success : false,
            message:'Error executing query',
        });
    }
});

router.delete('/:empNo', async (req, res) => {
  const { empNo } = req.params;

  try {

    const result = await connection.execute(
      `DELETE FROM emp WHERE empno = :empNo`,
      [empNo],
      { autoCommit: true }
    );

    res.json({
      success: true,
      message: "삭제되었습니다."
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).json({
            success : false,
            message:'Error executing delete',
        });
  }
});

router.post('/', async (req, res) => {
  const { empNo, eName, job, sal, deptNo } = req.body;

  try {
    await connection.execute(
      `INSERT INTO emp (empNo, eName, job, sal, deptno) 
      VALUES(:empNo, :eName, :job, :sal, :deptNo)`,
      [empNo, eName, job, sal, deptNo],
      { autoCommit: true }
    );
    res.json({
        succes : true,
        message: "추가되었습니다."
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).json({
            success : false,
            message:'Error executing query',
        });
  }
});

router.put('/:empNo', async (req, res) => {
  const { empNo } = req.params;
  const { eName, job, sal, deptNo } = req.body;

  try {
    await connection.execute(
      `UPDATE emp SET
        ename = :ename,
        job = :job,
        sal =  :sal,
        deptno =  :deptNo
        WHERE empNo = :empNo`,
      
      [eName, job, sal, deptNo, empNo],
      { autoCommit: true }
    );
    res.json({
        success : true,
        message:"수정되었음."
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).json({
            success : false,
            message:'Error executing query',
        });
  }
});

module.exports = router;