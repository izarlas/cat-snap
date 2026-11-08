import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Cat } from '../types/Cat.interface';

const MOCK_CATS = [
  {
    id: '1',
    name: 'First cat',
    description: 'This is the first cat',
    breed: 'Some random cat breed',
    age: 2,
    image: 'https://www.google.com',
  },
];

@Injectable({ providedIn: 'root' })
export class CatsService {
  constructor(private httpClient: HttpClient) {}

  getCats(): Observable<Cat[]> {
    return of(MOCK_CATS);

    // return this.httpClient.get<Cat[]>(CATS_URL);
  }
}
