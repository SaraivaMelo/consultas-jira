import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GraficoDevComponent } from './grafico-dev.component';

describe('GraficoDevComponent', () => {
  let component: GraficoDevComponent;
  let fixture: ComponentFixture<GraficoDevComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GraficoDevComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GraficoDevComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
