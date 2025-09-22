const router = require('express').Router();


router.get('/', (req,res)=>{
    res.status(200).json({status: true, message: "This is Users Page", user: req.user});
});

module.exports = router;