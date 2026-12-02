import {
    Config,
    updateConfig
} from './config.js';
import {
    logEvent,
    sendCachedEvents
} from './logging.js';

let intervalId = -1;

const init = ( config: Config, interval: number ) => {
    if ( intervalId >= 0 ) {
        try {
            clearInterval( intervalId );
        } catch { /* empty */ }
    } else {
        window.addEventListener( 'beforeunload', () => {
            sendCachedEvents();
        } );
    }

    updateConfig( config );
    intervalId = setInterval( () => {
        sendCachedEvents();
    }, interval * 1000 );
};

export default {
    init,
    'log': logEvent
};
