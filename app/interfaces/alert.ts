export type Alert = {
    attributes: AlertAttributes;
}

export type AlertAttributes = {
    header: string;
    description: string;
    severity: number;
    timeframe: string;
    lifecycle: string;
}