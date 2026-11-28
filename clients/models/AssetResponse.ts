/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AssetCategory } from './AssetCategory';
import type { AssetKind } from './AssetKind';
import type { Currency } from './Currency';
export type AssetResponse = {
    id: string;
    name: string;
    kind: AssetKind;
    category: AssetCategory;
    currency: Currency;
    /**
     * Balance in minor units
     */
    balance: number;
};

