const dotenv = require('dotenv');
dotenv.config();
const cookieParser = require('cookie-parser');


const {forLoggedInUsersOnly} = require('./middlewares/authentication');
const {forOwnersOnly, forAdminsOnly} = require('./middlewares/authorization');

const express = require('express');
const app = express();


const connection = require('./connection');
connection(process.env.DATABASE_URL);



const authRoute = require('./routes/authRoute');
const userRoute = require('./routes/userRoute');
const profileRoute = require('./routes/profileRoute');
const ownerRoute = require('./routes/ownerRoute');
const adminRoute = require('./routes/adminroute');

app.use(express.json());
app.use(cookieParser());


app.use('/api/auth', authRoute);
app.use('/api/users', forLoggedInUsersOnly, userRoute);
app.use('/api/profile', forLoggedInUsersOnly, profileRoute);
app.use('/api/owner', forLoggedInUsersOnly, forOwnersOnly, ownerRoute);
app.use('/api/admin', forLoggedInUsersOnly, forAdminsOnly, adminRoute);






app.listen(process.env.PORT, ()=>{
    console.log(`Server is running on http://localhost:${process.env.PORT}`);
})