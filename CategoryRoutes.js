const express = require("express")
const router = express.Router()

const {createCategory , getAllcategory  , getOneCategory , updateCategory , deleteCategory} = require("../controllers/CategoryController.js")

const {protectAdmin} = require("../middleware/adminAuthMiddleware.js")

router.route("/").post(protectAdmin ,createCategory)
router.route("/all").get(getAllcategory )
router.route("/:id")
.get(protectAdmin , getOneCategory )
.put(protectAdmin , updateCategory )
.delete (protectAdmin, deleteCategory)


module.exports = router