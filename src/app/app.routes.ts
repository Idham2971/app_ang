import { Routes } from '@angular/router';
import { NgModule } from '@angular/core';

import { DataBinding } from './shared/data-binding/data-binding';
import { Home } from './shared/home/home';
import { SignalDemo } from './shared/signal-demo/signal-demo';

export const routes: Routes = [
    {path: 'home', component: Home},
    {path: 'data-binding', component: DataBinding},
    {path: 'signal', component: SignalDemo}
];
