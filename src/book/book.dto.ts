import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export class BookDto{

  id: string;

  bookName: string;

  author: string;

  releaseDateTime: Date;

  createDateTime: Date;

  updateDateTime: Date;
}