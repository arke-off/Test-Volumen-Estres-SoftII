import { UserService } from "./models/UserService";
import { StressTest } from "./testing/StressTest";
import { VolumeTest } from "./testing/VolumeTest";

const service = new UserService();

console.log("---- VOLUME TEST ----");
VolumeTest.run(service, 10000);

console.log("---- STRESS TEST ----");
StressTest.run(service, 50000);

console.log("Total users created:", service.getAllUsers().length);
