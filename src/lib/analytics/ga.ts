import ReactGA from 'react-ga4'

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID

type EventHandler = {
    action: string,
    category: string,
    label?: string,
    value?: number
}

// inisialisasi google analytic dan dikirim ke dashboard GA nya
export function initGA() {
    if (GA_TRACKING_ID) {
        ReactGA.initialize(GA_TRACKING_ID)
        console.log('GA initialized with ID : ', GA_TRACKING_ID)
    }
}

// track per halaman -> kalau visit halaman, akan direport ke dashboard GA
export function pageView(url: string) {
    if (GA_TRACKING_ID) {
        ReactGA.send({ hitType: 'pageview', page: url })
    }
}

// track per event/action -> kalau ada klik button, trigger form, dsb.
export function event({ action, category, label, value }: EventHandler) {
    if (GA_TRACKING_ID) {
        ReactGA.event({ action, category, label, value })
    }
}