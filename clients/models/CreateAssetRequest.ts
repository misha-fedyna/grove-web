/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateAssetRequest = {
    name: string;
    kind: CreateAssetRequest.kind;
    currency: CreateAssetRequest.currency;
    /**
     * Balance in minor units
     */
    balance: number;
};
export namespace CreateAssetRequest {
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

