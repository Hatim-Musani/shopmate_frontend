import { AfterViewInit, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ScriptLoaderService } from 'src/app/services/script-loader.service';
declare var jQuery:any;
declare var Swiper:any;

@Component({
  selector: 'app-slider',
  templateUrl: './slider.component.html',
  styleUrls: ['./slider.component.css']
})
export class SliderComponent implements OnChanges{
  @Input() sliderData:any;
  constructor(private scriptLoader: ScriptLoaderService){}

  ngOnChanges(changes: SimpleChanges): void {
  }
}
