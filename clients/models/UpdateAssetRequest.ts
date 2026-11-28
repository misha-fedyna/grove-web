/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AssetKind } from './AssetKind';
import type { Currency } from './Currency';
export type UpdateAssetRequest = {
    name?: string;
    kind?: AssetKind;
    currency?: Currency;
    /**
     * Balance in minor units
     */
    balance?: number;
};

