import { Body, Controller, Get, Logger, Param } from '@nestjs/common';
import { BookService } from './book.service';
import { BookDto } from './book.dto';

@Controller('book')
export class BookController {
    logger = new Logger(BookController.name)
    constructor(private readonly bookService:BookService){}
    @Get()
    getAll(){
        return this.bookService.getAll()
    }
    @Get(':id')
    getOne(@Param('id') id:string){
        return this.bookService.getOne(id)
    }

    @Get()
    save(@Body() book:BookDto){
        return this.bookService.save(book)
    }
}
