import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector:
    "button[pet-icon-button], button[pet-round-button], button[pet-outlined-button], button[pet-button], a[pet-button]",
  imports: [],
  standalone: true,
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  host: {
    "[class.-active]": "toggle || active",
    "[class.-outlined]": "outlined",
    "[class.-round]": "round",
    "[class.-filled]": "!outlined && !round",
    "(click)": "toggleChange.emit(!toggle)",
    "[attr.color]": "color"
  }
})
export class ButtonComponent {
  @Input() toggle = false;
  @Input() active = false;
  @Input() outlined = false;
  @Input() round = false;
  @Input() color = "default";

  @Output() toggleChange = new EventEmitter();
  
  private _activeSelected = false;
  
  @Output() activeChange = new EventEmitter<boolean>();

  constructor() {}

  ngOnInit() {}

  get activeSelected(): boolean {
    return this._activeSelected;
  }

  @Input()
  set activeSelected(value: boolean) {
    this._activeSelected = value;
    this.activeChange.emit(this._activeSelected);
  }

  toggleActive() {
    this._activeSelected = !this._activeSelected;
    this.activeChange.emit(this._activeSelected);
  }
}
