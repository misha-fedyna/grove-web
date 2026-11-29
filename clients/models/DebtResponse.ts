/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Currency } from './Currency';
import type { DebtCategory } from './DebtCategory';
import type { DebtKind } from './DebtKind';
export type DebtResponse = {
    id: string;
    name: string;
    kind: DebtKind;
    category: DebtCategory;
    currency: Currency;
    /**
     * Balance in minor units
     */
    balance: number;
    /**
     * Yearly interest rate in basis points
     */
    interestRate: number | null;
    /**
     * Monthly payment in minor units
     */
    monthlyPayment: number | null;
};

