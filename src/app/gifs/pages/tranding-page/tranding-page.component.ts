import { Component, inject } from '@angular/core';
import { GifListComponent } from "../../components/gif-list/gif-list.component";
import { GifsService } from '@gifs/services/gifs.service';

@Component({
  selector: 'app-tranding-page',
  imports: [GifListComponent],
  templateUrl: './tranding-page.component.html',
})
export default class TrandingPageComponent {

  gifService = inject( GifsService )
}
