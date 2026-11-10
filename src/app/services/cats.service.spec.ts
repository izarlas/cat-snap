import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { Cat } from '../types/Cat.interface';
import { CatBreedResponse } from '../types/CatBreedResponse.interface';
import { CatsService } from './cats.service';

const CATS_API_URL = 'https://api.thecatapi.com/v1/breeds';

const ABYSSINIAN_BREED: CatBreedResponse = {
  id: 'abys',
  name: 'Abyssinian',
  description: 'Active and energetic.',
  temperament: 'Active, Energetic',
  origin: 'Egypt',
  life_span: '14 - 15',
  weight: { imperial: '7  -  10', metric: '3 - 5' },
  wikipedia_url: 'https://en.wikipedia.org/wiki/Abyssinian_(cat)',
  reference_image_id: '0XYvRd7oD',
};

const ABYSSINIAN_CAT: Cat = {
  id: 'abys',
  name: 'Abyssinian',
  description: 'Active and energetic.',
  temperament: 'Active, Energetic',
  origin: 'Egypt',
  lifeSpan: '14 - 15',
  weight: { imperial: '7  -  10', metric: '3 - 5' },
  wikipediaUrl: 'https://en.wikipedia.org/wiki/Abyssinian_(cat)',
  imageUrl: 'https://cdn2.thecatapi.com/images/0XYvRd7oD.jpg',
};

describe('CatsService', () => {
  let service: CatsService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CatsService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('maps each breed to a cat with an image url', async () => {
    const cats = firstValueFrom(service.getCats());

    httpTesting.expectOne(CATS_API_URL).flush([ABYSSINIAN_BREED]);

    expect(await cats).toEqual([ABYSSINIAN_CAT]);
  });

  it('sets a null image url when the breed has no reference image', async () => {
    const { reference_image_id, ...breedWithoutImage } = ABYSSINIAN_BREED;
    const cats = firstValueFrom(service.getCats());

    httpTesting.expectOne(CATS_API_URL).flush([breedWithoutImage]);

    expect((await cats)[0].imageUrl).toBeNull();
  });
});
