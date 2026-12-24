const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const empRouter = require('./routes/emp');
const userRouter = require('./routes/user');
const stuRouter = require('./routes/stu');


const app = express();
app.use(cors());
app.use(express.json());

// ejs 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '.')); // .은 경로

let connection;

// 엔드포인트
app.get('/', (req, res) => {
  res.send('Hello Express');
});

// 서버 시작
async function startServer(){
    await db.init();
    connection = await db.getConnection();
    empRouter.setConnection(connection);
    userRouter.setConnection(connection);
    stuRouter.setConnection(connection);

    app.use('/emp', empRouter);
    app.use('/user', userRouter);
    app.use('/stu', stuRouter);


    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });
}

startServer();