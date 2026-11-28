/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdateAssetRequest = {
    name?: string;
    kind?: UpdateAssetRequest.kind;
    currency?: UpdateAssetRequest.currency;
    /**
     * Balance in minor units
     */
    balance?: number;
};
export namespace UpdateAssetRequest {
    export enum kind {
        CARD = 'CARD',
        CASH = 'CASH',
        SAVINGS_ACCOUNT = 'SAVINGS_ACCOUNT',
        TERM_DEPOSIT = 'TERM_DEPOSIT',
        BROKERAGE = 'BROKERAGE',
        BONDS = 'BONDS',
        CRYPTO = 'CRYPTO',
        APARTMENT = 'APARTMENT',
        HOUSE = 'HOUSE',
        LAND = 'LAND',
    }
    export enum currency {
        EUR = 'EUR',
        USD = 'USD',
        UAH = 'UAH',
    }
}

