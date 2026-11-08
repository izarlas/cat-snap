import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideStore } from '@ngrx/store';
import { routes } from './app.routes';
import MainLayout from './layout/main-layout/main-layout';
import UserLayout from './layout/user-layout/user-layout';

describe('app routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideStore(),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
  });

  it('lazy loads the main layout on the root path', async () => {
    const harness = await RouterTestingHarness.create();

    const component = await harness.navigateByUrl('/');

    expect(component).toBeInstanceOf(MainLayout);
  });

  it('lazy loads the user layout on the user profile path', async () => {
    const harness = await RouterTestingHarness.create();

    const component = await harness.navigateByUrl('/user-profile');

    expect(component).toBeInstanceOf(UserLayout);
  });
});
