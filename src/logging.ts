import request from './request.js';

export interface Payload {
    'eventName': string;
    'payload': string;
}

let payloadCache: Payload[] = [];

export const logEvent = ( name: string, payload: number | string | object | boolean ) => {
    let normalizedPayload: string;

    if ( typeof payload === 'object' ) {
        normalizedPayload = JSON.stringify( payload );
    } else if ( typeof payload === 'string' ) {
        normalizedPayload = payload;
    } else {
        normalizedPayload = String( payload );
    }

    payloadCache.push( {
        'eventName': name,
        'payload': normalizedPayload
    } );
};


export const discardCachedEvents = () => {
    payloadCache = [];
};

export const sendCachedEvents = () => {
    if ( payloadCache.length > 0 ) {
        const serialized = JSON.stringify( payloadCache );

        payloadCache = [];
        request.put( '/log/create', serialized );
    }
};
