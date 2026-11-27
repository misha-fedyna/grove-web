/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ExchangeRateResponse } from '../models/ExchangeRateResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RatesService {
    /**
     * @returns ExchangeRateResponse
     * @throws ApiError
     */
    public static getCurrentRate(): CancelablePromise<Array<ExchangeRateResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/rates/current',
        });
    }
}
