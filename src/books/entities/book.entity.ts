/* eslint-disable prettier/prettier */
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { BookStatus } from '../dto/create-book.dto';

@Schema()
export class Book extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  author: string;

  @Prop({ required: true })
  genre: string;

  @Prop({ required: true })
  year: number;

  @Prop({ required: true, enum: BookStatus })
  status: BookStatus;
}

export const BookSchema = SchemaFactory.createForClass(Book);
