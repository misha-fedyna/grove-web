/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ProfileResponse } from '../models/ProfileResponse';
import type { UpdateProfileRequest } from '../models/UpdateProfileRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProfileService {
    /**
     * @returns ProfileResponse
     * @throws ApiError
     */
    public static getMe(): CancelablePromise<ProfileResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/profile/me',
        });
    }
    /**
     * @param requestBody
     * @returns ProfileResponse
     * @throws ApiError
     */
    public static updateProfile(
        requestBody: UpdateProfileRequest,
    ): CancelablePromise<ProfileResponse> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/profile/me',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
