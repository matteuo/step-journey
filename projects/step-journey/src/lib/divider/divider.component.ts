import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'lib-divider',
  templateUrl: './divider.component.html',
  styleUrls: ['./divider.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class DividerComponent {
  @Input() color: string = '#808080';
  @Input() width: string = '4px';
}
