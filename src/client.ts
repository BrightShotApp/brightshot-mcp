/**
 * Brightshot API Client
 *
 * HTTP client for communicating with the Brightshot v1 API.
 */

interface ApiResponse {
  requestId?: string;
  status?: string;
  output?: string[];
  error?: string;
  remainingGenerations?: number;
  [key: string]: unknown;
}

export class BrightshotClient {
  private apiKey: string;
  private baseUrl: string;

  constructor(apiKey: string, baseUrl: string = "https://api.bright-shot.com/api/v1") {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }

  private async request(endpoint: string, method: string = "GET", body?: Record<string, unknown>): Promise<ApiResponse> {
    const url = `${this.baseUrl}${endpoint}`;

    const headers: Record<string, string> = {
      "Authorization": `Bearer ${this.apiKey}`,
      "Content-Type": "application/json",
    };

    const options: RequestInit = {
      method,
      headers,
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    const data = await response.json() as ApiResponse;

    if (!response.ok) {
      throw new Error(data.error || `API request failed with status ${response.status}`);
    }

    return data;
  }

  // Account
  async getMe(): Promise<ApiResponse> {
    return this.request("/me");
  }

  // Virtual Staging
  async stage(imageUrl: string, style?: string, roomType?: string): Promise<ApiResponse> {
    return this.request("/stage", "POST", {
      image_url: imageUrl,
      style,
      room_type: roomType,
    });
  }

  // Photo Enhancement
  async enhance(imageUrl: string): Promise<ApiResponse> {
    return this.request("/enhance", "POST", {
      image_url: imageUrl,
    });
  }

  // Upscale
  async upscale(imageUrl: string): Promise<ApiResponse> {
    return this.request("/upscale", "POST", {
      image_url: imageUrl,
    });
  }

  // Natural Language Edit
  async edit(imageUrl: string, prompt: string): Promise<ApiResponse> {
    return this.request("/edit", "POST", {
      image_url: imageUrl,
      prompt,
    });
  }

  // Restyle
  async restyle(imageUrl: string, style: string, roomType?: string): Promise<ApiResponse> {
    return this.request("/restyle", "POST", {
      image_url: imageUrl,
      style,
      room_type: roomType,
    });
  }

  // Empty Room
  async emptyRoom(imageUrl: string): Promise<ApiResponse> {
    return this.request("/empty-room", "POST", {
      image_url: imageUrl,
    });
  }

  // Remove Objects
  async remove(imageUrl: string, objects: string | string[]): Promise<ApiResponse> {
    return this.request("/remove", "POST", {
      image_url: imageUrl,
      objects,
    });
  }

  // Blur Objects
  async blur(imageUrl: string, objects: string[]): Promise<ApiResponse> {
    return this.request("/blur", "POST", {
      image_url: imageUrl,
      objects,
    });
  }

  // Lighting
  async lighting(imageUrl: string, lightingStyle: string): Promise<ApiResponse> {
    return this.request("/lighting", "POST", {
      image_url: imageUrl,
      lighting_style: lightingStyle,
    });
  }

  // Window View
  async windowView(imageUrl: string, viewType: string): Promise<ApiResponse> {
    return this.request("/window-view", "POST", {
      image_url: imageUrl,
      view_type: viewType,
    });
  }

  // Clear Sky
  async clearSky(imageUrl: string): Promise<ApiResponse> {
    return this.request("/clear-sky", "POST", {
      image_url: imageUrl,
    });
  }

  // Sketch to Image
  async sketch(imageUrl: string, style?: string, roomType?: string): Promise<ApiResponse> {
    return this.request("/sketch", "POST", {
      image_url: imageUrl,
      style,
      room_type: roomType,
    });
  }

  // Floor Plan to Render
  async floorPlan(imageUrl: string, style?: string, roomType?: string): Promise<ApiResponse> {
    return this.request("/floor-plan", "POST", {
      image_url: imageUrl,
      style,
      room_type: roomType,
    });
  }

  // Text to Image
  async generate(prompt: string, style?: string, roomType?: string): Promise<ApiResponse> {
    return this.request("/generate", "POST", {
      prompt,
      style,
      room_type: roomType,
    });
  }

  // Inpaint
  async inpaint(imageUrl: string, maskUrl: string, prompt: string): Promise<ApiResponse> {
    return this.request("/inpaint", "POST", {
      image_url: imageUrl,
      mask_url: maskUrl,
      prompt,
    });
  }

  // Get Prediction Status
  async getPrediction(requestId: string): Promise<ApiResponse> {
    return this.request(`/prediction/${requestId}`);
  }

  // List Predictions
  async listPredictions(limit: number = 20): Promise<ApiResponse> {
    return this.request(`/predictions?limit=${limit}`);
  }
}
