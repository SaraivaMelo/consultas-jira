import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabelaDevComponent } from './tabela-dev.component';

describe('TabelaDevComponent', () => {
  let component: TabelaDevComponent;
  let fixture: ComponentFixture<TabelaDevComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TabelaDevComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TabelaDevComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
