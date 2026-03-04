import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BookEntity } from '../model/book';
import { Repository } from 'typeorm';
import { BookDto } from './book.dto';
@Injectable()
export class BookService {
  private readonly logger = new Logger(BookService.name);

  constructor(
    @InjectRepository(BookEntity) private readonly repo: Repository<BookEntity>,
  ) {}

  public async getAll(){
    this.logger.debug('Getting all books');
    return await this.repo.find()

  }
  public async getOne(id:string){
    return await this.repo.findOne({
        where:{
            id:id
        }
    })
  }
  public async save(book:BookDto){
    this.logger.debug('Saving book' + book);
    return await this.repo.save(book)
  }
}
