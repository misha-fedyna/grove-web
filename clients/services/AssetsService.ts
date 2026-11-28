/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AssetResponse } from '../models/AssetResponse';
import type { CreateAssetRequest } from '../models/CreateAssetRequest';
import type { UpdateAssetRequest } from '../models/UpdateAssetRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AssetsService {
    /**
     * @returns AssetResponse
     * @throws ApiError
     */
    public static getAssets(): CancelablePromise<Array<AssetResponse>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/assets',
        });
    }
    /**
     * @param requestBody
     * @returns AssetResponse
     * @throws ApiError
     */
    public static createAsset(
        requestBody: CreateAssetRequest,
    ): CancelablePromise<AssetResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/assets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns AssetResponse
     * @throws ApiError
     */
    public static updateAsset(
        id: string,
        requestBody: UpdateAssetRequest,
    ): CancelablePromise<AssetResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/assets/{id}',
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
    public static deleteAsset(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/assets/{id}',
            path: {
                'id': id,
            },
        });
    }
}
