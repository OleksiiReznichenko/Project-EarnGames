// SMOOTH WHEEL SCROLLING ON DESKTOP. NATIVE SCROLLING IS KEPT FOR KEYBOARDS AND REDUCED MOTION
if (window.SmoothScroll) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.SmoothScroll.destroy();
    } else {
        window.SmoothScroll({
            animationTime    : 600,
            stepSize         : 75,
            accelerationDelta : 20,
            accelerationMax   : 2,
            keyboardSupport   : false,
            arrowScroll       : 50,
            pulseAlgorithm   : true,
            pulseScale       : 4,
            pulseNormalize   : 1,
            touchpadSupport   : true,
        });
    }
}
