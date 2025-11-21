import { InjectionToken } from "@angular/core";
import { Authentication, Registration } from "../../domain/usecases";

export const AUTHENTICATION = new InjectionToken<Authentication>('Authentication');
export const REGISTRATION = new InjectionToken<Registration>('Registration');