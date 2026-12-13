import {AbstractMesh} from '@babylonjs/core/Meshes/abstractMesh';
import {Mesh} from '@babylonjs/core/Meshes/mesh';
import {Scene} from '@babylonjs/core/scene';
import {SceneLoader} from '@babylonjs/core/Loading/sceneLoader';
import {Axis, Space, Vector3} from '@babylonjs/core/Maths/math';
import {PointerDragBehavior} from '@babylonjs/core/Behaviors/Meshes/pointerDragBehavior';
import '@babylonjs/loaders/glTF/2.0/glTFLoader';
import {ContextType} from "../../Context";
import {minMantraSpeed} from "../../constants";
import {speedObservable} from "../../observables";
import {lerp} from '../../utils';

export class Wheel extends Mesh {
    private model?: AbstractMesh;
    private fingerGrip = 0.2;
    private minimumSpeed = 0.01;
    private _speed = 0.01;
    private friction = 0.99;
    private lastRelativePosition?: number;
    private context: ContextType;

    constructor(name: string, scene: Scene, context: ContextType, failed: () => void) {
        super(name, scene);
        this.context = context;

        SceneLoader.ShowLoadingScreen = false;

        SceneLoader.Append('/assets/prayer-wheel/', 'prayerdrum.gltf', scene, () => {
            this.model = scene.meshes.find(mesh => mesh.name === 'baked');
            if (!this.model) return failed();
            this.initDrag();
            scene.onBeforeRenderObservable.add(this.rotateWheel);
            scene.executeWhenReady(() => {
                if (scene.isDisposed) return;
                context.loaded = true;
                const loader = document.getElementById('Loader');
                if (loader) {
                    loader.style.opacity = '0';
                    window.setTimeout(() => loader.remove(), 450);
                }
            });
        }, undefined, failed);
    }

    initDrag() {
        var pointerDragBehavior = new PointerDragBehavior({dragAxis: new Vector3(1, 0, 0)});
        pointerDragBehavior.moveAttached = false;
        pointerDragBehavior.useObjectOrienationForDragging = true;

        pointerDragBehavior.onDragStartObservable.add((event) => {
            const pickResult = this.getScene().pick(this.getScene().pointerX, this.getScene().pointerY);

            if (pickResult && pickResult.hit && pickResult.pickedPoint) {
                this.lastRelativePosition = Math.max(-1, Math.min(1, pickResult.pickedPoint.z / 2.5));
            }
        })

        pointerDragBehavior.onDragObservable.add((event) => {
            const pickResult = this.getScene().pick(this.getScene().pointerX, this.getScene().pointerY);

            if (pickResult && pickResult.hit && pickResult.pickedPoint) {

                const relativePosition = Math.max(-1, Math.min(1, pickResult.pickedPoint.z / 2.5));

                if (this.lastRelativePosition !== undefined) {
                    const oldAngle = Math.acos(this.lastRelativePosition);
                    const newAngle = Math.acos(relativePosition);
                    const speed = newAngle - oldAngle;

                    if (speed > 0) {
                        this.setSpeed(speed);
                    }
                }

                this.lastRelativePosition = relativePosition;
            }
        })

        pointerDragBehavior.onDragEndObservable.add((event) => {
            this.lastRelativePosition = undefined;
        })

        if (this.model) {
            this.model.addBehavior(pointerDragBehavior);
        }
    }

    get speed () {
        return this._speed;
    }

    set speed(value: number) {
        this._speed = value;
        speedObservable.notifyObservers(value);
    }

    setSpeed(pixels: number) {
        let targetSpeed = Math.max(pixels, this.speed);

        let speed = lerp(this.speed, targetSpeed, this.fingerGrip);

        this.setSpeedToContext(speed);
        this.speed = speed;

        if (!this.context.everSpinned) {
            this.context.everSpinned = true;
        }
    }

    // Optimization to run tree updates only when boundry of minMantraSpeed is reached
    setSpeedToContext(newSpeed: number) {
        if (((newSpeed >= minMantraSpeed && this.speed <= minMantraSpeed) ||
            (this.speed >= minMantraSpeed && newSpeed <= minMantraSpeed))) {
            this.context.speed = newSpeed;
        }
    }

    rotateWheel = () => {
        if (this.model) {
            this.model.rotate(Axis.Y, -this.speed, Space.WORLD);
        }

        let newSpeed = this.speed * this.friction;

        if (this.context.autoRotation) {
            newSpeed = Math.max(this.minimumSpeed, newSpeed);
        }

        this.setSpeedToContext(newSpeed);
        this.speed = newSpeed;


    }
}