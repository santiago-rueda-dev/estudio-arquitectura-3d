export interface WebGLCapabilities {
  supported: boolean;
  isSoftwareGl: boolean;
  rendererName: string;
}

let cachedCapabilities: WebGLCapabilities | null = null;

export function detectWebGLCapabilities(): WebGLCapabilities {
  if (cachedCapabilities) {
    return cachedCapabilities;
  }

  if (typeof document === 'undefined') {
    cachedCapabilities = {
      supported: true,
      isSoftwareGl: false,
      rendererName: 'unknown',
    };
    return cachedCapabilities;
  }

  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      (probeCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);

    if (!gl) {
      cachedCapabilities = {
        supported: false,
        isSoftwareGl: true,
        rendererName: 'none',
      };
      return cachedCapabilities;
    }

    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    const param = debugExt ? debugExt.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererName = String(gl.getParameter(param) || '');

    // Release probe context immediately so we never exhaust browser WebGL contexts
    gl.getExtension('WEBGL_lose_context')?.loseContext();

    const isSoftwareGl =
      /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererName);

    cachedCapabilities = {
      supported: true,
      isSoftwareGl,
      rendererName,
    };
    return cachedCapabilities;
  } catch {
    cachedCapabilities = {
      supported: true,
      isSoftwareGl: false,
      rendererName: 'fallback',
    };
    return cachedCapabilities;
  }
}
