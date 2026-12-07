/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CashflowCategory } from './CashflowCategory';
import type { CashflowType } from './CashflowType';
import type { Currency } from './Currency';
export type CreateCashflowLineRequest = {
    /**
     * Amount in minor units
     */
    amount: number;
    /**
     * Date in YYYY-MM-DD format
     */
    date: string;
    type: CashflowType;
    category: CashflowCategory;
    name: string;
    currency: Currency;
    /**
     * Month in YYYY-MM format
     */
    month: string;
};

