/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CashflowDebtPaymentsResponse } from '../models/CashflowDebtPaymentsResponse';
import type { CashflowLineResponse } from '../models/CashflowLineResponse';
import type { CopyCashflowMonthRequest } from '../models/CopyCashflowMonthRequest';
import type { CreateCashflowLineRequest } from '../models/CreateCashflowLineRequest';
import type { CreateCashflowRecordRequest } from '../models/CreateCashflowRecordRequest';
import type { UpdateCashflowLineRequest } from '../models/UpdateCashflowLineRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CashflowService {
    /**
     * @param month Month in YYYY-MM format
     * @returns CashflowLineResponse
     * @throws ApiError
     */
    public static getLines(
        month: string,
    ): CancelablePromise<Array<CashflowLineResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/cashflow/lines',
            query: {
                'month': month,
            },
        });
    }
    /**
     * @param requestBody
     * @returns CashflowLineResponse
     * @throws ApiError
     */
    public static createLine(
        requestBody: CreateCashflowLineRequest,
    ): CancelablePromise<CashflowLineResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/cashflow/lines',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param month Month in YYYY-MM format
     * @returns CashflowDebtPaymentsResponse
     * @throws ApiError
     */
    public static getDebtPayments(
        month: string,
    ): CancelablePromise<CashflowDebtPaymentsResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/cashflow/debt-payments',
            query: {
                'month': month,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns CashflowLineResponse
     * @throws ApiError
     */
    public static updateLine(
        id: string,
        requestBody: UpdateCashflowLineRequest,
    ): CancelablePromise<CashflowLineResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/cashflow/lines/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static deleteLine(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/cashflow/lines/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns CashflowLineResponse
     * @throws ApiError
     */
    public static createRecord(
        id: string,
        requestBody: CreateCashflowRecordRequest,
    ): CancelablePromise<CashflowLineResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/cashflow/lines/{id}/records',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns void
     * @throws ApiError
     */
    public static deleteRecord(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/cashflow/records/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param requestBody
     * @returns CashflowLineResponse
     * @throws ApiError
     */
    public static copyMonth(
        requestBody: CopyCashflowMonthRequest,
    ): CancelablePromise<Array<CashflowLineResponse>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/cashflow/copy',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
