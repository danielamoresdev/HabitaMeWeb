import { getTestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';

// Inicializar entorno de pruebas sin Zone.js
getTestBed().initTestEnvironment(
  BrowserTestingModule,
  platformBrowserTesting()
);

