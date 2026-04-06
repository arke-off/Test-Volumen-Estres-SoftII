import { UserService } from "../models/UserService";
import { Logger } from "../utils/Logger";

export class StressTest {

    static run(service: UserService, iterations: number): void {

        Logger.log(`Starting stress test with ${iterations} requests`);

        const start = Date.now();

        for (let i = 0; i < iterations; i++) {
            service.createUser(
                `User${i}`,
                `user${i}@mail.com`
            );
        }

        const end = Date.now();

        Logger.log(`Stress test finished`);
        Logger.log(`Execution time: ${end - start} ms`);
    }

}
