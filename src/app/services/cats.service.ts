import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { Cat } from '../types/Cat.interface';
import { CatBreedResponse } from '../types/CatBreedResponse.interface';

const CATS_API_URL = 'https://api.thecatapi.com/v1/breeds';
const CAT_IMAGES_BASE_URL = 'https://cdn2.thecatapi.com/images';

@Injectable({ providedIn: 'root' })
export class CatsService {
  private readonly httpClient = inject(HttpClient);

  getCats(): Observable<Cat[]> {
    return this.httpClient
      .get<CatBreedResponse[]>(CATS_API_URL, {
        headers: {
          'x-api-key': import.meta.env.NG_APP_CATS_API_KEY,
        },
      })
      .pipe(
        map((catResponse) => catResponse.map((catResponse) => this.mapToCat(catResponse))),
        catchError((error: HttpErrorResponse) => {
          console.error('Failed to load cats', error);

          return of([]);
        }),
      );
  }

  private mapToCat(breed: CatBreedResponse): Cat {
    return {
      id: breed.id,
      name: breed.name,
      description: breed.description,
      temperament: breed.temperament,
      origin: breed.origin,
      lifeSpan: breed.life_span,
      weight: breed.weight,
      wikipediaUrl: breed.wikipedia_url,
      imageUrl: this.constructImageUrl(breed.reference_image_id),
    };
  }

  private constructImageUrl(referenceImageId?: string): string | null {
    if (!referenceImageId) {
      return null;
    }

    return `${CAT_IMAGES_BASE_URL}/${referenceImageId}.jpg`;
  }
}
