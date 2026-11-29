/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateDebtRequest } from '../models/CreateDebtRequest';
import type { DebtResponse } from '../models/DebtResponse';
import type { UpdateDebtRequest } from '../models/UpdateDebtRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class DebtsService {
    /**
     * @returns DebtResponse
     * @throws ApiError
     */
    public static getDebts(): CancelablePromise<Array<DebtResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/debts',
        });
    }
    /**
     * @param requestBody
     * @returns DebtResponse
     * @throws ApiError
     */
    public static createDebt(
        requestBody: CreateDebtRequest,
    ): CancelablePromise<DebtResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/debts',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns DebtResponse
     * @throws ApiError
     */
    public static updateDebt(
        id: string,
        requestBody: UpdateDebtRequest,
    ): CancelablePromise<DebtResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/debts/{id}',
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
    public static deleteDebt(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/debts/{id}',
            path: {
                'id': id,
            },
        });
    }
}
