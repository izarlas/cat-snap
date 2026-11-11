import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { Cat } from '../../types/Cat.interface';
import { CatsService } from '../../services/cats.service';
import { inject } from '@angular/core';
import { pipe, switchMap, tap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';

const LOAD_CATS_ERROR_MESSAGE = 'Failed to load cats';

type CatsState = {
  cats: Cat[];
  isLoading: boolean;
  error: string | null;
};

const initialState: CatsState = {
  cats: [],
  isLoading: false,
  error: null,
};

export const CatsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, catsService = inject(CatsService)) => ({
    loadCats: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        switchMap(() =>
          catsService.getCats().pipe(
            tapResponse({
              next: (cats) => patchState(store, { cats, isLoading: false, error: null }),
              error: () =>
                patchState(store, {
                  error: LOAD_CATS_ERROR_MESSAGE,
                  isLoading: false,
                }),
            }),
          ),
        ),
      ),
    ),
  })),
);
