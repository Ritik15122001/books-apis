/* eslint-disable prettier/prettier */
import { IsString, IsNotEmpty, IsNumber, IsEnum, Min, Max } from 'class-validator';

export enum BookStatus {
  Available = 'Available',
  Issued = 'Issued',
}

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  author: string;

  @IsString()
  @IsNotEmpty()
  genre: string;

  @IsNumber()
  @Min(1000)
  @Max(2100)
  year: number;

  @IsEnum(BookStatus)
  status: BookStatus;
}
