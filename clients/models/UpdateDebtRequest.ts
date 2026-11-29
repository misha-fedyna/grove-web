/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Currency } from './Currency';
import type { DebtKind } from './DebtKind';
export type UpdateDebtRequest = {
    name?: string;
    kind?: DebtKind;
    currency?: Currency;
    /**
     * Balance in minor units
     */
    balance?: number;
    /**
     * Yearly interest rate in basis points
     */
    interestRate?: number | null;
    /**
     * Monthly payment in minor units
     */
    monthlyPayment?: number | null;
};

