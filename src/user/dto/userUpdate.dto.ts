import { IsEnum, IsString, IsOptional} from "class-validator";
import { userRole } from "src/common/enums";

export class userUpdateDto{
    @IsOptional()
    @IsString()
    username?:string;
    @IsOptional()
    @IsEnum(userRole)
    role?:userRole;
}