import {
    Config,
    updateConfig
} from './config.js';
import {
    logEvent,
    sendCachedEvents
} from './logging.js';

let intervalId = -1;

/**
 * Initialize the flaglogr sdk
 * @param config - The configuration
 * @param interval - The interval, in seconds, after which to send the events to the backend.
 */
const init = ( config: Config, interval: number ) => {
    if ( intervalId >= 0 ) {
        try {
            clearInterval( intervalId );
        } catch { /* empty */ }
    } else {
        window.addEventListener( 'beforeunload', () => {
            sendCachedEvents( true );
        } );
    }

    updateConfig( config );
    intervalId = setInterval( () => {
        sendCachedEvents();
    }, interval * 1000 );

    console.log( '[flaglogr] initialized' );
};

export default {
    init,
    'log': logEvent
};
