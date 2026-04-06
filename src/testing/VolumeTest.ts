import { UserService } from "../models/UserService";
import { Logger } from "../utils/Logger";

export class VolumeTest {

    static run(service: UserService, amount: number): void {

        Logger.log(`Generating volume of ${amount} users`);

        for (let i = 0; i < amount; i++) {
            service.createUser(
                `VolumeUser${i}`,
                `volume${i}@mail.com`
            );
        }

        Logger.log(`Users stored: ${service.getAllUsers().length}`);

    }

}
