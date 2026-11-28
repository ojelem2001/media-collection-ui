import { Component, Input, computed, input } from '@angular/core';
import { IMedia } from '../../models/media.interface';
import { IMediaPlatform } from '../../models/media-platform.interface';
import { AggregatorType } from '../../models/aggregator.enum';
import { MediaType } from '../../models/media.enum';

@Component({
  selector: 'app-media-item',
  standalone: true,
  templateUrl: './media-item.component.html',
  styleUrls: ['./media-item.component.scss']
})
export class MediaItemComponent {
 $media = input.required<IMedia>({ alias: "media"});

  mediaType = MediaType;
  aggregatorType = AggregatorType;

  $genres = computed(() => {
    const m = this.$media();
    return m.aggregators?.find(x => x.type === AggregatorType.Kinopoisk)?.genres ?? [];
  });

  getAggregator(media: IMedia, type: AggregatorType): IMediaPlatform | null | undefined {
    return media.aggregators?.find(x => x.type == type);
  }
}