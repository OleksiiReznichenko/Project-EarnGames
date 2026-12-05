<script setup lang="ts">
import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { onMounted, onUnmounted, ref, watch, type PropType } from 'vue';
import boxFallback from '@/assets/img/MysteryBox/box-1.png';

// THE MODEL WAS PREPARED FOR THE LEGACY LIGHTING OF THREE.JS R147,
// THESE VALUES KEEP THE ORIGINAL LOOK WITH THE CURRENT PHYSICALLY BASED LIGHTING
const LEGACY_LIGHT_SCALE = Math.PI;
const MAX_PIXEL_RATIO = 2;

// THE PAGE OPENS THE BOX WITH THIS PROP,
// ON PHONES THE MODEL IS PLACED UNDER THE TEXT BLOCK
const props = defineProps({
    isOpened: {
        type: Boolean,
        default: false
    },
    textBlock: {
        type: Object as PropType<HTMLElement | null>,
        default: null
    }
});

// PHONES AND SMALL TABLETS: THE MODEL FILLS THE SPACE UNDER THE TEXT
const MOBILE_QUERY = '(max-width: 850px)';
const MOBILE_GAP = 24;
const MOBILE_MIN_HEIGHT = 260;
const MOBILE_MAX_HEIGHT = 620;
const MOBILE_FILL = .78;

// THE CLIPS OF THE MODEL ARE ONE REVEAL: THE PACKAGE MOVES BEHIND THE CARD AND THE QUESTION MARK FLIPS.
// THEY DO NOT FORM A LOOP, SO THE IDLE STATE IS THE CLOSED POSE WITH A LIGHT FLOAT,
// THE REVEAL PLAYS FORWARD ON OPENING AND BACKWARD AFTER IT
const MODEL_Y = -3;
const FLOAT_HEIGHT = .12;
const FLOAT_SPEED = 1.3;
const SWAY_ANGLE = .04;
const SWAY_SPEED = .6;

// THREE JS ESSENTIALS
let scene: THREE.Scene | null = null;
let renderer: THREE.WebGLRenderer | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let boxModel: THREE.Object3D | null = null;

// ANIMATION
let mixer: THREE.AnimationMixer | null = null;
let actions: THREE.AnimationAction[] = [];
let timer: THREE.Timer | null = null;
let revealDuration = 0;
let revealTime = 0;
let elapsed = 0;
let frame = 0;
let isDisposed = false;

// SIZE OF THE CLOSED MODEL AT SCALE 1
let modelBounds: THREE.Box3 | null = null;
let modelX = 0;
let modelY = MODEL_Y;

// CAMERA SETTINGS
const fov = 35;
const near = 1;
const far = 600;

// DOM
const sceneContainer = ref<HTMLElement | null>(null);

// SHOWN WHEN WEBGL OR THE MODEL IS NOT AVAILABLE
const isFallback = ref(false);

// PREVIOUS WINDOW WIDTH FOR RESIZE
let prevWidth: number = 0;
let resizeTimeout: ReturnType<typeof setTimeout> | undefined;
let textObserver: ResizeObserver | null = null;

const isReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = (): boolean => window.matchMedia(MOBILE_QUERY).matches;

// FREE AREA UNDER THE TEXT, RELATIVE TO THE SCENE CONTAINER
const getMobileArea = (): { top: number, width: number, height: number } => {
    const container = sceneContainer.value;
    if (!container) return { top: 0, width: window.innerWidth, height: window.innerHeight };

    const textBottom = props.textBlock
        ? props.textBlock.getBoundingClientRect().bottom - container.getBoundingClientRect().top
        : 0;
    const start = Math.max(0, textBottom + MOBILE_GAP);
    const free = container.clientHeight - start;
    const height = Math.min(Math.max(free, MOBILE_MIN_HEIGHT), MOBILE_MAX_HEIGHT);

    return { top: start + Math.max(0, (free - height) / 2), width: container.clientWidth, height };
};

const getRendererSize = (): [number, number] => {
    if (!isMobile()) return [window.innerWidth * 1.2, window.innerHeight * 1.2];
    const area = getMobileArea();
    return [area.width, area.height];
};

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// INIT 3D MODEL AND ANIMATION
const initAnimation = (): void => {
    if (renderer || !sceneContainer.value) return;

    try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
        isFallback.value = true;
        return;
    }

    // SCENE
    scene = new THREE.Scene();

    // CAMERA SETUP
    const [width, height] = getRendererSize();
    camera = new THREE.PerspectiveCamera(fov, width / height, near, far);
    camera.position.set(5, 0, 16);
    camera.lookAt(scene.position);

    // RENDERER SETUP, LINEAR OUTPUT AS IN THE ORIGINAL VERSION
    THREE.ColorManagement.enabled = false;
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
    renderer.setSize(width, height);
    placeCanvas();
    renderer.toneMapping = THREE.ReinhardToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    sceneContainer.value.appendChild(renderer.domElement);

    // LIGHTNING SETUP
    const ambient = new THREE.AmbientLight(0xEEEEEE, LEGACY_LIGHT_SCALE);
    scene.add(ambient);

    const spotLight = new THREE.SpotLight(0xE17ECF, 4.5 * LEGACY_LIGHT_SCALE, 0, Math.PI / 3, 0, 0);
    spotLight.position.set(-18, 12, 35);

    if (window.outerWidth < 850) {
        spotLight.position.set(-18, 7, 35);
    }
    scene.add(spotLight);

    const light = new THREE.HemisphereLight( 0xCCCCCC, 0xE17ECF, 3 * LEGACY_LIGHT_SCALE );
    scene.add( light );

    // LEGACY LINEAR FALLOFF AT THE DISTANCE OF THE MODEL WAS ABOUT 0.9
    const pointLight = new THREE.PointLight( 0xE17ECF, 10 * LEGACY_LIGHT_SCALE * .9, 200, 0 );
    pointLight.position.set( 10, 10, 10 );
    scene.add( pointLight );

    // LOAD SETUP
    const loader = new GLTFLoader();
    loader.load('/box.glb', (gltf: GLTF) => {
        // THE PAGE WAS CLOSED WHILE THE MODEL WAS LOADING
        if (isDisposed || !scene) {
            disposeObject(gltf.scene);
            return;
        }

        boxModel = gltf.scene;
        scene.add(boxModel);

        // ALL CLIPS SHARE ONE TIMELINE AND STOP AT THEIR LAST FRAME
        mixer = new THREE.AnimationMixer(boxModel);
        actions = gltf.animations.map(clip => {
            const action = (mixer as THREE.AnimationMixer).clipAction(clip);
            action.setLoop(THREE.LoopOnce, 1);
            action.clampWhenFinished = true;
            return action.play();
        });
        revealDuration = Math.max(0, ...gltf.animations.map(clip => clip.duration));
        modelBounds = measureClosed(boxModel);
        setRevealTime(props.isOpened ? revealDuration : 0);

        modelScailing();
        boxModel.position.set(modelX, modelY, 0);

        timer = new THREE.Timer();
        timer.connect(document);

        if (isReducedMotion()) {
            // ONE STILL FRAME INSTEAD OF THE LOOP
            render();
        } else {
            animate();
        }
    }, undefined, () => {
        if (!isDisposed) isFallback.value = true;
    });
};

// SHOW THE REVEAL AT THE GIVEN SECOND
const setRevealTime = (time: number): void => {
    if (!mixer) return;
    revealTime = Math.min(Math.max(time, 0), revealDuration);
    actions.forEach(action => {
        action.paused = false;
        action.time = Math.min(revealTime, action.getClip().duration);
    });
    mixer.update(0);
};

// BOUNDS OF THE CLOSED BOX. THE PACKAGE ONLY MOVES BEHIND THE CARD DURING THE REVEAL,
// SO THE CARD KEEPS THE SAME HEIGHT AND THE IDLE BOX STAYS CENTERED
const measureClosed = (model: THREE.Object3D): THREE.Box3 => {
    setRevealTime(0);
    return new THREE.Box3().setFromObject(model);
};

// ON PHONES THE CANVAS COVERS ONLY THE AREA UNDER THE TEXT
const placeCanvas = (): void => {
    if (!renderer) return;
    const style = renderer.domElement.style;
    if (isMobile()) {
        style.position = 'absolute';
        style.left = '0';
        style.top = `${getMobileArea().top}px`;
    } else {
        style.position = '';
        style.left = '';
        style.top = '';
    }
};

const render = (): void => {
    if (renderer && scene && camera) renderer.render(scene, camera);
};

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// ANIMATE 3D MODEL
const animate = (timestamp?: number): void => {
    if (isDisposed || !timer) return;

    timer.update(timestamp);
    const delta = Math.min(timer.getDelta(), .1);

    // PLAY THE REVEAL TOWARDS THE CURRENT STATE, ONLY WHILE IT CHANGES
    const target = props.isOpened ? revealDuration : 0;
    if (revealTime !== target) {
        setRevealTime(revealTime + (target > revealTime ? delta : -delta));
    }

    // IDLE FLOAT, INDEPENDENT FROM THE REVEAL, SO IT NEVER JUMPS
    elapsed += delta;
    if (boxModel) {
        boxModel.position.y = modelY + Math.sin(elapsed * FLOAT_SPEED) * FLOAT_HEIGHT;
        boxModel.rotation.y = Math.sin(elapsed * SWAY_SPEED) * SWAY_ANGLE;
    }

    render();

    frame = requestAnimationFrame(animate);
};

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// SCALE 3D MODEL
const modelScailing = (): void => {
    if (!boxModel) return;

    if (isMobile() && modelBounds && camera) {
        fitMobile(boxModel, modelBounds, camera);
        return;
    }

    modelX = 0;
    modelY = MODEL_Y;
    boxModel.position.set(modelX, modelY, 0);
    boxModel.scale.set(.3, .3, .3);

    if (window.outerWidth < 1300 && window.outerHeight > 900 && window.outerWidth > 1000) {
        boxModel.scale.set(.22, .22, .22);
    }

    if (window.outerWidth < 1100) {
        boxModel.scale.set(.26, .26, .26);
    }

    if (window.outerWidth > 2100) {
        boxModel.scale.set(.28, .28, .28);
    }

    if (window.outerWidth < 850) {
        boxModel.scale.set(.21, .21, .21);
    }
};

// SCALE THE MODEL TO THE CANVAS UNDER THE TEXT AND CENTER IT
const fitMobile = (model: THREE.Object3D, bounds: THREE.Box3, view: THREE.PerspectiveCamera): void => {
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const visibleHeight = 2 * view.position.length() * Math.tan(THREE.MathUtils.degToRad(view.fov / 2));
    const scale = Math.min(
        visibleHeight * MOBILE_FILL / size.y,
        visibleHeight * view.aspect * MOBILE_FILL / Math.max(size.x, size.z)
    );

    model.scale.setScalar(scale);
    modelX = -center.x * scale;
    modelY = -center.y * scale;
    model.position.set(modelX, modelY, -center.z * scale);
};

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// RESIZE 3D MODEL
const updateSize = (): void => {
    if (!camera || !renderer) return;

    const [width, height] = getRendererSize();
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    modelScailing();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
    renderer.setSize(width, height);
    placeCanvas();
    prevWidth = window.outerWidth;

    if (isReducedMotion()) render();
};

const onWindowResize = (): void => {
    if (Math.abs(window.outerWidth - prevWidth) < 50) return;
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(updateSize, 150);
};

const onOrientationChange = (): void => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(updateSize, 150);
};

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// FREE GEOMETRIES, MATERIALS AND TEXTURES OF AN OBJECT
const disposeObject = (object: THREE.Object3D): void => {
    object.traverse(child => {
        const mesh = child as THREE.Mesh;
        if (!mesh.isMesh) return;

        mesh.geometry?.dispose();
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach(material => {
            if (!material) return;
            Object.values(material).forEach(value => {
                if (value instanceof THREE.Texture) value.dispose();
            });
            material.dispose();
        });
    });
};

// WITHOUT MOTION THE FINAL STATE IS SHOWN AT ONCE
watch(() => props.isOpened, opened => {
    if (!isReducedMotion() || !mixer) return;
    setRevealTime(opened ? revealDuration : 0);
    render();
});

// THE TEXT ABOVE THE MODEL CHANGES ITS HEIGHT WITH THE COPY AND THE FONTS
watch(() => props.textBlock, element => {
    textObserver?.disconnect();
    textObserver = null;
    if (!element || typeof ResizeObserver === 'undefined') return;
    textObserver = new ResizeObserver(() => {
        if (!isMobile()) return;
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(updateSize, 150);
    });
    textObserver.observe(element);
});

onMounted(() => {
    isDisposed = false;
    prevWidth = window.outerWidth;

    // INIT 3D MODEL AND ANIMATION
    initAnimation();

    // RESIZE
    window.addEventListener('resize', onWindowResize);
    window.addEventListener('orientationchange', onOrientationChange);
});

// CLEAN THREE JS DATA
onUnmounted(() => {
    isDisposed = true;
    cancelAnimationFrame(frame);
    clearTimeout(resizeTimeout);
    textObserver?.disconnect();
    textObserver = null;

    window.removeEventListener('resize', onWindowResize);
    window.removeEventListener('orientationchange', onOrientationChange);

    if (mixer && boxModel) {
        mixer.stopAllAction();
        mixer.uncacheRoot(boxModel);
    }
    if (scene) disposeObject(scene);

    timer?.dispose();
    renderer?.dispose();
    renderer?.domElement.remove();

    scene = null;
    renderer = null;
    camera = null;
    boxModel = null;
    mixer = null;
    actions = [];
    timer = null;
    modelBounds = null;
});
</script>

<template>
    <div ref="sceneContainer" class="model-scene">
        <img v-if="isFallback" :src="boxFallback" alt="" class="model-fallback">
    </div>
</template>

<style lang="scss" scoped>
.model-scene {
    position: absolute;
    width: 100% !important;
    height: 100% !important;
    z-index: 1000;
    transition: all .3s !important;
    top: 10%;
    left: -4%;

    @media only screen and (max-width: 1300px) and (min-height: 900px) and (min-width: 900px),
    only screen and (max-width: 1100px) {
        left: 2%;
    }

    @media only screen and (max-width: 1000px) {
        left: 10%;
    }

    // ON PHONES THE CANVAS IS PLACED UNDER THE TEXT FROM THE SCRIPT
    @media only screen and (max-width: 850px) {
        top: 0;
        left: 0;
    }

    .model-fallback {
        position: absolute;
        top: 20%;
        left: 30%;
        width: 40%;
        object-fit: contain;
    }
}
</style>