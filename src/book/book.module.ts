import { BookService } from './book.service';
import { BookController } from './book.controller';
import { Module } from '@nestjs/common';

@Module({
    controllers:[BookController],
    providers:[BookService]
})
export class BookModule {

}
