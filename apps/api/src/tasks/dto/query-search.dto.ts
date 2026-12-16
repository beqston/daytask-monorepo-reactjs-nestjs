import { IsOptional, IsString } from "class-validator";
import { QuerySearch } from "@daytask/types";

export class QuerySearchDTO implements QuerySearch {
    @IsOptional()
    @IsString()
    title?: string | undefined;

    @IsOptional()
    @IsString()
    details?: string | undefined;

    @IsOptional()
    @IsString()
    dateFrom?: string | undefined;

    @IsOptional()
    @IsString()
    toDate?: string | undefined;
}