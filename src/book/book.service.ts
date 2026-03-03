import { Injectable } from '@nestjs/common';

@Injectable()
export class BookService {
    getBooks(){
        return 'Books page';
    }
}
