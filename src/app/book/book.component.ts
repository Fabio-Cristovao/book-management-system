import { Component, OnInit } from '@angular/core';
import { Book } from '../models/models.book';

@Component({
  selector: 'app-book',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.css'],
})
export class BookComponent implements OnInit {
  bookTitle: string = '';
  bookAuthor: string = '';

  books: Book[] = [];

  ngOnInit(): void {
    this.books = this.getBooks();
  }

  addBook(): void {
    if (this.bookTitle.trim() && this.bookAuthor.trim()) {
      const newBook: Book = {
        id: Date.now(),
        title: this.bookTitle,
        author: this.bookAuthor,
      };
      this.books.push(newBook);
      localStorage.setItem('books', JSON.stringify(this.books));
    }
    this.bookTitle = '';
    this.bookAuthor = '';
  }

  getBooks(): Book[] {
    return JSON.parse(localStorage.getItem('books') || '[]');
  }

  removeBooks(index: number): void {
    console.log(index);
    const storedBooks = localStorage.getItem('books');
    if (storedBooks) {
      const books: Book[] = JSON.parse(storedBooks);
      this.books.splice(index, 1);
      console.log(books);
      localStorage.setItem('books', JSON.stringify(this.books));
    }
  }
}
