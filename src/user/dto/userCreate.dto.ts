import { IsEnum, IsNotEmpty, IsString} from "class-validator";
import { userRole } from "src/common/enums";

export class userCreateDto{
    @IsString()
    @IsNotEmpty()
    username:string;
    @IsString()
    @IsNotEmpty()
    @IsEnum(userRole)
    role:userRole;
}