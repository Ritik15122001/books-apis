import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BooksModule } from './books/books.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    
     MongooseModule.forRoot(
       'mongodb+srv://ritikkumar764585_db_user:ZpyUMRYJjiNtCfNh@book-dashbard-data.nwn8uwp.mongodb.net/'
    ),

    
    BooksModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
