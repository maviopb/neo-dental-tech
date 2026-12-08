// ==================================================
// THEO VALEN — REALISTIC IMPLANT V3
// MODELAGEM PROCEDURAL AVANÇADA
// ==================================================

const canvas = document.getElementById("implant-model");
const range = document.getElementById("implant-range");
const percentage = document.getElementById("implant-percentage");
const reset = document.getElementById("implant-reset");
const buttons = document.querySelectorAll(".implant-option");

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

let selectedPart = "crown";
let targetExplosion = Number(range.value) / 100;
let explosion = targetExplosion;
let orbitControls = null;

// ==================================================
// INFORMAÇÕES INTERATIVAS
// ==================================================

const information = {
  crown: {
    category: "01 / CERAMIC SYSTEM",
    title: "Estética em cada detalhe.",
    text: "A coroa protética reproduz a anatomia do dente, contribuindo para a estética e a função mastigatória.",
  },

  connector: {
    category: "02 / CONNECTION SYSTEM",
    title: "A conexão essencial.",
    text: "O conector protético estabelece a união entre o implante e a prótese.",
  },

  implant: {
    category: "03 / TITANIUM SYSTEM",
    title: "A base de tudo.",
    text: "O implante é instalado no osso e funciona como suporte para a futura prótese dentária.",
  },
};

function selectPart(button) {
  selectedPart = button.dataset.part;

  buttons.forEach((item) => {
    const active = item === button;

    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });

  const data = information[selectedPart];

  document.getElementById("part-category").textContent = data.category;

  document.getElementById("part-title").textContent = data.title;

  document.getElementById("part-text").textContent = data.text;
}

// Interação dos botões
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    selectPart(button);
  });
});

// Iniciar sempre no primeiro botão
if (buttons.length > 0) {
  selectPart(buttons[0]);
}

range.addEventListener("input", () => {
  targetExplosion = Number(range.value) / 100;
  percentage.textContent = `${range.value}%`;
});

reset.addEventListener("click", () => {
  range.value = 0;
  targetExplosion = 0;
  percentage.textContent = "0%";

  if (orbitControls) {
    orbitControls.reset();
  }
});

// ==================================================
// INICIALIZAÇÃO
// ==================================================

async function startModel() {
  try {
    const THREE = await import("https://esm.sh/three@0.170.0");

    const { OrbitControls } =
      await import("https://esm.sh/three@0.170.0/examples/jsm/controls/OrbitControls.js");

    const { RoomEnvironment } =
      await import("https://esm.sh/three@0.170.0/examples/jsm/environments/RoomEnvironment.js");

    // ==========================================
    // CENA E RENDERIZAÇÃO
    // ==========================================

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      34,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      100,
    );

    camera.position.set(5, 3.5, 11);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    renderer.setClearColor(0x000000, 0);

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    renderer.toneMappingExposure = 0.95;

    // ==========================================
    // AMBIENTE DE REFLEXOS
    // ==========================================

    const pmrem = new THREE.PMREMGenerator(renderer);

    const room = new RoomEnvironment();

    const environment = pmrem.fromScene(room, 0.04);

    scene.environment = environment.texture;

    room.dispose();
    pmrem.dispose();

    // ==========================================
    // CONTROLES
    // ==========================================

    const controls = new OrbitControls(camera, renderer.domElement);

    orbitControls = controls;

    controls.enableDamping = true;
    controls.dampingFactor = 0.065;

    controls.enablePan = false;
    controls.enableZoom = true;

    controls.minDistance = 8;
    controls.maxDistance = 19;

    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.65;

    controls.target.set(0, 0.5, 0);

    controls.update();
    controls.saveState();

    // ==========================================
    // ILUMINAÇÃO DE ESTÚDIO
    // ==========================================

    const ambient = new THREE.AmbientLight(0xffffff, 0.35);

    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff4e8, 2.5);

    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdceeff, 1.2);

    fillLight.position.set(-5, 3, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x00bfff, 1.8);

    rimLight.position.set(-3, 2, -5);
    scene.add(rimLight);

    const topLight = new THREE.DirectionalLight(0xffffff, 1.3);

    topLight.position.set(0, 8, 0);
    scene.add(topLight);

    // ==========================================
    // TEXTURAS PROCEDURAIS
    // ==========================================

    function createTexture(type) {
      const textureCanvas = document.createElement("canvas");

      textureCanvas.width = 512;
      textureCanvas.height = 512;

      const ctx = textureCanvas.getContext("2d");

      const imageData = ctx.createImageData(512, 512);

      for (let y = 0; y < 512; y++) {
        for (let x = 0; x < 512; x++) {
          const index = (y * 512 + x) * 4;

          let value;

          if (type === "metal") {
            value = 128 + Math.sin(y * 2.8) * 15 + Math.random() * 25;
          } else {
            value =
              128 +
              Math.sin(x * 0.13) * Math.cos(y * 0.11) * 9 +
              Math.random() * 12;
          }

          imageData.data[index] = value;
          imageData.data[index + 1] = value;
          imageData.data[index + 2] = value;
          imageData.data[index + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);

      const texture = new THREE.CanvasTexture(textureCanvas);

      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;

      texture.repeat.set(type === "metal" ? 2 : 1, type === "metal" ? 4 : 1);

      texture.anisotropy = Math.min(
        8,
        renderer.capabilities.getMaxAnisotropy(),
      );

      return texture;
    }

    const metalTexture = createTexture("metal");
    const enamelTexture = createTexture("enamel");

    // ==========================================
    // MATERIAIS
    // ==========================================

    const titanium = new THREE.MeshStandardMaterial({
      color: 0x78828a,

      metalness: 0.98,
      roughness: 0.34,

      bumpMap: metalTexture,
      bumpScale: 0.008,

      envMapIntensity: 1.15,
    });

    const polishedMetal = new THREE.MeshStandardMaterial({
      color: 0xa1a7ad,

      metalness: 1,
      roughness: 0.22,

      bumpMap: metalTexture,
      bumpScale: 0.003,

      envMapIntensity: 1.3,
    });

    const connectorMaterial = polishedMetal.clone();

    const ceramic = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,

      vertexColors: true,

      metalness: 0,
      roughness: 0.28,

      clearcoat: 0.65,
      clearcoatRoughness: 0.22,

      ior: 1.52,

      specularIntensity: 0.65,

      bumpMap: enamelTexture,
      bumpScale: 0.012,

      envMapIntensity: 0.85,
    });

    // ==========================================
    // MODELO PRINCIPAL
    // ==========================================

    const model = new THREE.Group();

    scene.add(model);

    // ==========================================
    // COROA ANATÔMICA
    // GEOMETRIA CONSTRUÍDA POR ANÉIS
    // ==========================================

    function createAnatomicalCrown() {
      const segments = 160;
      const rings = 110;

      const vertices = [];
      const indices = [];
      const colors = [];
      const uvs = [];

      const cusps = [
        { x: -0.48, z: -0.4, height: 0.34 },
        { x: 0.47, z: -0.38, height: 0.29 },
        { x: -0.44, z: 0.42, height: 0.27 },
        { x: 0.43, z: 0.39, height: 0.22 },
      ];

      const cervicalColor = new THREE.Color(0xd9c5a6);

      const bodyColor = new THREE.Color(0xf1e7d5);

      const enamelColor = new THREE.Color(0xfffaf0);

      function occlusalHeight(x, z) {
        let height = 0.47;

        for (const cusp of cusps) {
          const distance = (x - cusp.x) ** 2 + (z - cusp.z) ** 2;

          height += cusp.height * Math.exp(-distance / 0.13);
        }

        // Sulcos principais assimétricos

        const grooveX = Math.exp(
          -Math.pow((x - 0.06 * Math.sin(z * 5)) / 0.065, 2),
        );

        const grooveZ = Math.exp(
          -Math.pow((z - 0.05 * Math.sin(x * 6)) / 0.075, 2),
        );

        height -= Math.max(grooveX, grooveZ) * 0.095;

        // Fossa central

        height -= 0.07 * Math.exp(-(x * x + z * z) / 0.055);

        return height;
      }

      for (let j = 0; j <= rings; j++) {
        const t = j / rings;

        for (let i = 0; i <= segments; i++) {
          const angle = (i / segments) * Math.PI * 2;

          const c = Math.cos(angle);
          const s = Math.sin(angle);

          // Contorno quadrangular arredondado

          const exponent = 2 / 3.1;

          const outlineX = Math.sign(c) * Math.pow(Math.abs(c), exponent);

          const outlineZ = Math.sign(s) * Math.pow(Math.abs(s), exponent);

          let radius;
          let x;
          let y;
          let z;

          if (t < 0.12) {
            // Fechamento da base cervical

            const q = t / 0.12;

            radius = 0.68 * q;

            x = outlineX * radius;
            z = outlineZ * radius * 0.87;

            y = -0.62;
          } else if (t < 0.65) {
            // Paredes laterais do molar

            const q = (t - 0.12) / 0.53;

            radius = 0.68 + 0.32 * Math.sin((q * Math.PI) / 2);

            x = outlineX * radius;
            z = outlineZ * radius * 0.87;

            y = -0.62 + q * 1.0;

            // Linha cervical irregular

            y += Math.cos(angle * 2) * 0.035 * (1 - q);
          } else {
            // Superfície mastigatória

            const q = (t - 0.65) / 0.35;

            radius = Math.cos((q * Math.PI) / 2);

            x = outlineX * radius;
            z = outlineZ * radius * 0.87;

            const surface = occlusalHeight(x, z);

            const blend = Math.min(q * 5, 1);

            y = 0.38 + (surface - 0.38) * blend;
          }

          // Anatomia assimétrica

          const asymmetry =
            1 + 0.025 * Math.cos(angle * 3) + 0.018 * Math.sin(angle * 5);

          x *= asymmetry;
          z *= asymmetry;

          // Microdetalhes do esmalte

          const detail =
            Math.sin(x * 38 + z * 11) * Math.cos(y * 31 + z * 24) * 0.0015;

          const radialWeight = Math.min(1, Math.hypot(x, z) * 5);

          vertices.push(
            x * 1.08 + detail * radialWeight,
            y + detail,
            z * 1.03 + detail * radialWeight,
          );

          // Variação natural de tonalidade

          const color = new THREE.Color();

          if (t < 0.35) {
            color.lerpColors(cervicalColor, bodyColor, t / 0.35);
          } else {
            color.lerpColors(
              bodyColor,
              enamelColor,
              Math.min((t - 0.35) / 0.45, 1),
            );
          }

          const variation = Math.sin(x * 13 + y * 7) * Math.cos(z * 12) * 0.012;

          color.multiplyScalar(1 + variation);

          colors.push(color.r, color.g, color.b);

          uvs.push(i / segments, t);
        }
      }

      for (let j = 0; j < rings; j++) {
        for (let i = 0; i < segments; i++) {
          const a = j * (segments + 1) + i;
          const b = a + segments + 1;

          indices.push(a, b, a + 1, b, b + 1, a + 1);
        }
      }

      const geometry = new THREE.BufferGeometry();

      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(vertices, 3),
      );

      geometry.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(colors, 3),
      );

      geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));

      geometry.setIndex(indices);
      geometry.computeVertexNormals();

      return geometry;
    }

    const crown = new THREE.Mesh(createAnatomicalCrown(), ceramic);

    crown.rotation.y = Math.PI / 7;

    model.add(crown);

    // ==========================================
    // CORPO DO IMPLANTE
    // PERFIL INDUSTRIAL TORNEADO
    // ==========================================

    const implant = new THREE.Group();

    const implantProfile = [
      new THREE.Vector2(0.0, -2.05),
      new THREE.Vector2(0.23, -2.05),
      new THREE.Vector2(0.34, -1.92),
      new THREE.Vector2(0.4, -1.65),
      new THREE.Vector2(0.44, -1.2),
      new THREE.Vector2(0.48, -0.75),
      new THREE.Vector2(0.52, -0.3),
      new THREE.Vector2(0.55, 0.15),
      new THREE.Vector2(0.57, 0.35),
      new THREE.Vector2(0.62, 0.4),
      new THREE.Vector2(0.62, 0.53),
      new THREE.Vector2(0.45, 0.53),
      new THREE.Vector2(0.0, 0.53),
    ];

    const implantBody = new THREE.Mesh(
      new THREE.LatheGeometry(implantProfile, 128),

      titanium,
    );

    implant.add(implantBody);

    // ==========================================
    // ROSCA HELICOIDAL COM PERFIL INDUSTRIAL
    // ==========================================

    function createIndustrialThread() {
      const turns = 11;
      const steps = 1600;

      const profile = [
        { radius: 0.0, y: -0.075 },
        { radius: 0.11, y: -0.02 },
        { radius: 0.14, y: 0.015 },
        { radius: 0.12, y: 0.045 },
        { radius: 0.0, y: 0.075 },
      ];

      const vertices = [];
      const indices = [];
      const uvs = [];

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;

        const angle = t * turns * Math.PI * 2;

        const baseRadius = 0.33 + t * 0.23;

        const height = -1.9 + t * 2.18;

        const fade = Math.min(1, t * 25, (1 - t) * 25);

        profile.forEach((point, p) => {
          const radius = baseRadius + point.radius * fade;

          vertices.push(
            Math.cos(angle) * radius,

            height + point.y,

            Math.sin(angle) * radius,
          );

          uvs.push(t * turns, p / (profile.length - 1));
        });
      }

      const size = profile.length;

      for (let i = 0; i < steps; i++) {
        for (let j = 0; j < size - 1; j++) {
          const a = i * size + j;
          const b = a + size;

          indices.push(a, a + 1, b, a + 1, b + 1, b);
        }
      }

      const geometry = new THREE.BufferGeometry();

      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(vertices, 3),
      );

      geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));

      geometry.setIndex(indices);
      geometry.computeVertexNormals();

      return geometry;
    }

    const thread = new THREE.Mesh(createIndustrialThread(), titanium);

    implant.add(thread);

    // Anel superior polido

    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.63, 0.59, 0.13, 128),

      polishedMetal,
    );

    collar.position.y = 0.47;

    implant.add(collar);

    // Microanéis cervicais

    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.575, 0.014, 12, 128),

        polishedMetal,
      );

      ring.rotation.x = Math.PI / 2;

      ring.position.y = 0.21 + i * 0.065;

      implant.add(ring);
    }

    model.add(implant);

    // ==========================================
    // CONECTOR PROTÉTICO
    // ==========================================

    const connector = new THREE.Group();

    const connectorProfile = [
      new THREE.Vector2(0.0, -0.1),
      new THREE.Vector2(0.4, -0.1),
      new THREE.Vector2(0.49, 0.0),
      new THREE.Vector2(0.59, 0.08),
      new THREE.Vector2(0.59, 0.19),
      new THREE.Vector2(0.52, 0.24),
      new THREE.Vector2(0.43, 0.38),
      new THREE.Vector2(0.36, 0.75),
      new THREE.Vector2(0.31, 0.85),
      new THREE.Vector2(0.17, 0.85),
      new THREE.Vector2(0.17, 0.6),
      new THREE.Vector2(0.0, 0.6),
    ];

    const connectorBody = new THREE.Mesh(
      new THREE.LatheGeometry(connectorProfile, 128),

      connectorMaterial,
    );

    connector.add(connectorBody);

    // Encaixe hexagonal inferior

    const hexagonalBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.35, 0.18, 6),

      connectorMaterial,
    );

    hexagonalBase.position.y = -0.13;

    connector.add(hexagonalBase);

    model.add(connector);

    // ==========================================
    // DESTAQUE DAS PEÇAS
    // ==========================================

    function highlightParts() {
      // Destaque discreto para preservar o realismo

      ceramic.emissive.setHex(selectedPart === "crown" ? 0x00202b : 0x000000);

      connectorMaterial.emissive.setHex(
        selectedPart === "connector" ? 0x003344 : 0x000000,
      );

      titanium.emissive.setHex(
        selectedPart === "implant" ? 0x002b3a : 0x000000,
      );
    }

    // ==========================================
    // RESPONSIVIDADE
    // ==========================================

    function resize() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;

      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);
    }

    const observer = new ResizeObserver(resize);

    observer.observe(canvas);

    resize();

    // ==========================================
    // VISIBILIDADE E DESEMPENHO
    // ==========================================

    let visible = true;

    const visibilityObserver = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    });

    visibilityObserver.observe(canvas);

    // ==========================================
    // ANIMAÇÃO
    // ==========================================

    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);

      if (!visible || document.hidden) return;

      const time = clock.getElapsedTime();

      explosion += (targetExplosion - explosion) * (reducedMotion ? 1 : 0.065);

      // Vista montada e explodida

      implant.position.y = -explosion * 0.65;

      connector.position.y = 0.53 + explosion * 0.5;

      crown.position.y = 1.8 + explosion * 1.45;

      // Flutuação suave

      model.position.y = reducedMotion ? 0 : Math.sin(time * 0.9) * 0.045;

      // Ajuste do enquadramento

      const targetY = 0.25 + explosion * 0.4;

      controls.target.y += (targetY - controls.target.y) * 0.06;

      const desiredZoom = 1.15 - explosion * 0.23;

      camera.zoom += (desiredZoom - camera.zoom) * 0.06;

      camera.updateProjectionMatrix();

      highlightParts();

      controls.update();

      renderer.render(scene, camera);
    }

    animate();

    console.log("THEO VALEN — Realistic Implant V3 carregado.");
  } catch (error) {
    console.error("Erro ao carregar o implante:", error);

    document.querySelector(".model-instruction").textContent =
      "Visualização 3D indisponível.";
  }
}

startModel();
