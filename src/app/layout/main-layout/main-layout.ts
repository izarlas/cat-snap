import { Component } from '@angular/core';
import { Navbar } from '../../components/shared/navbar/navbar';
import { Footer } from '../../components/shared/footer/footer';
import { CardLayout } from '../card-layout/card-layout';

@Component({
  imports: [Navbar, Footer, CardLayout],
  selector: 'app-main-layout',
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export default class MainLayout {}
