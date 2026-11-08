import { Component } from '@angular/core';
import { Navbar } from '../../components/shared/navbar/navbar';
import { Footer } from '../../components/shared/footer/footer';

@Component({
  imports: [Navbar, Footer],
  selector: 'app-not-found',
  styleUrl: './not-found.scss',
  templateUrl: './not-found.html',
})
export default class NotFound {}
