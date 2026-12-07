/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CashflowCategory } from './CashflowCategory';
import type { CashflowRecordResponse } from './CashflowRecordResponse';
import type { CashflowType } from './CashflowType';
import type { Currency } from './Currency';
export type CashflowLineResponse = {
    id: string;
    type: CashflowType;
    category: CashflowCategory;
    name: string;
    currency: Currency;
    /**
     * Month in YYYY-MM format
     */
    month: string;
    /**
     * Sum of records in minor units
     */
    total: number;
    records: Array<CashflowRecordResponse>;
};

