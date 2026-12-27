// const express = require('express');
// const app = express();
// const port = 5000;
// const apiKey = '123456'

// const authMiddleware = (req, res, next) => {
//     const key = req.headers['x-api-key'];

//     if (!key || key !== apiKey) {
//         return res.status(401).json({
//             message: 'Unauthorized'
//         });
//     }

//     next();
// };

// app.get('/', (req, res) => {
//     res.send('Welcome to Aedifico API');
// });

// app.get('/user/:id', (req,res)=>{
//     if(req.params.id==='1'){
//         res.status(200).json({
//             name: 'user name',
//             age: 12
//         })
//     }else{
//         res.status(404).json({
//             message: 'User not found'
//         })
//     }
// })

// app.get("/profile" , (req, res)=>{
//     res.json({
//         name: 'mmd',
//         age: 11
//     })
// })

// app.get('/products',authMiddleware ,(req, res)=>{
//     const {sort , category} = req.query
//     res.json({
//         sort,
//         category
//     })
// })
// app.listen(port, () => {
//     console.log(`Server running on port ${port}`);
// });

require('dotenv').config();

const express = require('express');
const app = express();
app.use(express.json());
const userRoutes = require('./routes/userRoutes');

app.use('/users', userRoutes);

app.listen(5000, () => {
    console.log('Server running on port 5000');
});