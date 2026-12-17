import {labels} from '../labels';
import * as React from 'react';
import {Scene} from '@babylonjs/core/scene';
import {Engine} from '@babylonjs/core/Engines/engine';
import {Vector3, Color3} from '@babylonjs/core/Maths/math';
import {DirectionalLight} from '@babylonjs/core/Lights/directionalLight';
import {BoxBuilder} from '@babylonjs/core/Meshes/Builders/boxBuilder';
import {CubeTexture} from '@babylonjs/core/Materials/Textures/cubeTexture';
import {Texture} from '@babylonjs/core/Materials/Textures/texture';
import {PBRMaterial} from '@babylonjs/core/Materials/PBR/pbrMaterial';
import '@babylonjs/core/Materials/Textures/Loaders/envTextureLoader';
import "@babylonjs/core/Materials/standardMaterial";
import "@babylonjs/core/Animations/animatable";
import "@babylonjs/core/Materials/Textures/Loaders/ddsTextureLoader";
import { Context } from "../Context";

import {Wheel} from './3d/Wheel';
import {WheelCamera} from './3d/WheelCamera';

const skyboxPath = '/assets/environment-specular.env';

export class ViewPort extends React.Component {

    private canvas = React.createRef<HTMLCanvasElement>();
    private scene!: Scene;
    private engine!: Engine;
    private camera!: WheelCamera;
    private light!: DirectionalLight;
    private karmaWheel!: Wheel;

    private observer?: IntersectionObserver;
    private onScreen = true;
    private draw = () => this.scene.render();
    private updateRendering = () => {
        if (document.hidden || !this.onScreen) this.engine.stopRenderLoop(this.draw);
        else this.engine.runRenderLoop(this.draw);
    }
    private resize = () => {
        const canvas = this.canvas.current!;
        this.camera.radius = Math.min(23, Math.max(14.3, 9.5 * canvas.clientHeight / canvas.clientWidth));
        this.engine.resize();
    }
    private failed = () => {
        const loader = document.getElementById('Loader');
        if (loader) loader.classList.add('failed');
    }

    componentDidMount() {
        if (!Engine.isSupported()) return this.failed();
        this.engine = new Engine(this.canvas.current, true, undefined, true);
        this.scene = new Scene(this.engine);

        this.camera = new WheelCamera(this.scene);

        this.light = new DirectionalLight('light1', new Vector3(-5, 6, 3), this.scene);
        this.light.direction = new Vector3(-0.892, -0.405, -0.2);
        this.light.intensity = 2;
        this.light.shadowEnabled = false;

        var skybox = BoxBuilder.CreateBox("skyBox", {size: 50.0}, this.scene);
        var skyboxMaterial = new PBRMaterial("skyBox", this.scene);
        skyboxMaterial.backFaceCulling = false;
        skyboxMaterial.reflectionTexture = new CubeTexture(
            skyboxPath,
            this.scene);
        skyboxMaterial.reflectionTexture.coordinatesMode = Texture.SKYBOX_MODE;
        skyboxMaterial.albedoColor = new Color3(1, 1, 1);
        skyboxMaterial.reflectivityColor = new Color3(1, 1, 1);
        skyboxMaterial.microSurface = 0.7;
        skybox.material = skyboxMaterial;

        if (!this.scene.environmentTexture) {
            this.scene.environmentTexture = CubeTexture.CreateFromPrefilteredData(skyboxPath, this.scene);
        }

        this.karmaWheel = new Wheel('wheel', this.scene, this.context, this.failed);
        this.resize();
        window.addEventListener('resize', this.resize);
        document.addEventListener('visibilitychange', this.updateRendering);
        if ('IntersectionObserver' in window) {
            this.observer = new IntersectionObserver(([entry]) => {
                this.onScreen = entry.isIntersecting;
                this.updateRendering();
            });
            this.observer.observe(this.canvas.current!);
        }
        this.updateRendering();
    }

    componentWillUnmount() {
        if (!this.engine) return;
        this.observer && this.observer.disconnect();
        window.removeEventListener('resize', this.resize);
        document.removeEventListener('visibilitychange', this.updateRendering);
        this.engine.dispose();
    }

    render() {
        return <canvas aria-label={labels.spin} tabIndex={0} role="button" aria-keyshortcuts="Enter Space"
            onPointerDown={event => event.currentTarget.dataset.pointerFocus = "true"}
            onBlur={event => { delete event.currentTarget.dataset.pointerFocus; }}
            onKeyDown={event => {
                delete event.currentTarget.dataset.pointerFocus;
                if (event.key === " " || event.key === "Enter") {
                    event.preventDefault();
                    if (this.karmaWheel) this.karmaWheel.setSpeed(1);
                }
            }} ref={this.canvas} className="ViewPort" touch-action="none"></canvas>;
    }
}

ViewPort.contextType = Context;