import { Component } from '@angular/core';
import { NavBar } from '../../common/nav-bar/nav-bar';
import { ModeSelector } from './mode-selector/mode-selector';
import { SearchFlight } from './search-flight/search-flight';
import { DatePicker } from '../../shared/components/date-picker/date-picker';

@Component({
  selector: 'app-landing-page',
  imports: [NavBar,ModeSelector,SearchFlight],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {

}
