const express= require("express");
const {registeruser,currentuser,loginuser} = require("../controllers/userController");
const validToken = require("../middleware/validateTokenHandler");
const router = express.Router();


router.post("/register",registeruser);
router.post("/login",loginuser);
router.get("/current", validToken , currentuser);

module.exports = router;