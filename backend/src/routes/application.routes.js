import express from "express"
import apllicationController from '../controller/application.controller.js'
import authUser from "../middleware/auth.middleware.js"

const router=express.Router()
router.use(authUser)

router.post('/application',apllicationController.createApplication)
router.get('/getapp',apllicationController.getApplication)
router.get('/getappstats',apllicationController.getApplicationStats)
router.get('/getappByid/:id',apllicationController.getSingleApplication)
router.patch('/update/:id',apllicationController.updateAppliction)
router.delete('/delete/:id',apllicationController.deletApplication)

export default router
