import { Scene, Camera, WebGLRenderer } from 'three';

type SceneInfo = {
    scene: Scene;
    updateFn: () => void;
};

export class SceneManager {
    private scenes: { [name: string]: SceneInfo } = {};
    private activeScene: SceneInfo | null = null;
    private renderer: WebGLRenderer;

    constructor(renderer: WebGLRenderer) {
        this.renderer = renderer;
    }

    add(name: string, scene: Scene, updateFn: () => void) {
        this.scenes[name] = { scene, updateFn };
    }

    setActive(name: string) {
        this.activeScene = this.scenes[name];
    }

    update() {
        if (this.activeScene && this.activeScene.updateFn) {
            this.activeScene.updateFn();
        }
    }

    render(camera: Camera) {
        if (this.activeScene) {
            this.renderer.render(this.activeScene.scene, camera);
        }
    }
}
