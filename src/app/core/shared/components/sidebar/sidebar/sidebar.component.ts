import { Component } from '@angular/core';
import { Input } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Input() collapsed = false;

  ngOnInit() {
    console.log('Sidebar init');
  }
  ngOnDestroy() {
    console.log('Sidebar destroyed');
  }
}
