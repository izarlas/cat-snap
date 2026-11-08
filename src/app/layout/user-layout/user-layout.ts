import { Component } from '@angular/core';
import { Navbar } from '../../components/shared/navbar/navbar';
import { Footer } from '../../components/shared/footer/footer';
import { UserProfile } from '../../components/features/user-profile/user-profile';

@Component({
  imports: [UserProfile, Navbar, Footer],
  selector: 'app-user-layout',
  styleUrl: './user-layout.scss',
  templateUrl: './user-layout.html',
})
export default class UserLayout {}
