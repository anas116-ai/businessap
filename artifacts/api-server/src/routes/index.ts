import { Router, type IRouter } from "express";
import healthRouter from "./health";
import usersRouter from "./users";
import jobsRouter from "./jobs";
import businessesRouter from "./businesses";
import productsRouter from "./products";
import servicesRouter from "./services";
import propertiesRouter from "./properties";
import eventsRouter from "./events";
import reviewsRouter from "./reviews";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use(usersRouter);
router.use(jobsRouter);
router.use(businessesRouter);
router.use(productsRouter);
router.use(servicesRouter);
router.use(propertiesRouter);
router.use(eventsRouter);
router.use(reviewsRouter);
router.use(dashboardRouter);

export default router;
