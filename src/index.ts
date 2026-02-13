#!/usr/bin/env node

/**
 * Brightshot MCP Server
 *
 * A Model Context Protocol server that provides AI-powered real estate
 * photo enhancement capabilities through the Brightshot API.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { BrightshotClient } from "./client.js";

// Get API key from environment
const API_KEY = process.env.BRIGHTSHOT_API_KEY;
const API_URL = process.env.BRIGHTSHOT_API_URL || "https://api.bright-shot.com/api/v1";

if (!API_KEY) {
  console.error("Error: BRIGHTSHOT_API_KEY environment variable is required");
  process.exit(1);
}

const client = new BrightshotClient(API_KEY, API_URL);

// Create the MCP server
const server = new McpServer({
  name: "brightshot",
  version: "1.0.0",
});

// =============================================================================
// Tool Definitions
// =============================================================================

// Stage - Virtual staging
server.tool(
  "stage",
  "Add furniture to empty rooms using AI virtual staging. Transforms empty spaces into beautifully furnished interiors.",
  {
    image_url: z.string().url().describe("URL of the image to stage"),
    style: z.string().optional().describe("Interior style (modern, minimalist, scandinavian, luxury, industrial, rustic, coastal, bohemian)"),
    room_type: z.string().optional().describe("Type of room (living-room, bedroom, kitchen, dining-room, bathroom, home-office)"),
  },
  async ({ image_url, style, room_type }) => {
    const result = await client.stage(image_url, style, room_type);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Enhance - Photo enhancement
server.tool(
  "enhance",
  "Enhance photo quality, color, lighting, and clarity. Perfect for improving real estate photos.",
  {
    image_url: z.string().url().describe("URL of the image to enhance"),
  },
  async ({ image_url }) => {
    const result = await client.enhance(image_url);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Upscale - Improve resolution
server.tool(
  "upscale",
  "Improve image quality and resolution. Upscales images while maintaining quality.",
  {
    image_url: z.string().url().describe("URL of the image to upscale"),
  },
  async ({ image_url }) => {
    const result = await client.upscale(image_url);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Edit - Natural language editing
server.tool(
  "edit",
  "Edit images using natural language instructions. Describe the changes you want to make.",
  {
    image_url: z.string().url().describe("URL of the image to edit"),
    prompt: z.string().describe("Describe the changes you want (e.g., 'change the sofa to blue', 'add a plant in the corner')"),
  },
  async ({ image_url, prompt }) => {
    const result = await client.edit(image_url, prompt);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Restyle - Change room style
server.tool(
  "restyle",
  "Change the interior design style of a room while preserving the structure.",
  {
    image_url: z.string().url().describe("URL of the image to restyle"),
    style: z.string().describe("Target style (modern, minimalist, scandinavian, luxury, industrial, rustic, coastal, bohemian)"),
    room_type: z.string().optional().describe("Type of room"),
  },
  async ({ image_url, style, room_type }) => {
    const result = await client.restyle(image_url, style, room_type);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Empty Room - Remove furniture
server.tool(
  "empty_room",
  "Remove all furniture and decorations from a room, leaving only the bare structure.",
  {
    image_url: z.string().url().describe("URL of the image to empty"),
  },
  async ({ image_url }) => {
    const result = await client.emptyRoom(image_url);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Remove - Object removal
server.tool(
  "remove",
  "Remove specific objects from an image. The area will be filled naturally.",
  {
    image_url: z.string().url().describe("URL of the image"),
    objects: z.string().describe("Object(s) to remove (e.g., 'the red car', 'trash bin and cables')"),
  },
  async ({ image_url, objects }) => {
    const result = await client.remove(image_url, objects);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Blur - Privacy blur
server.tool(
  "blur",
  "Blur specific objects in an image for privacy (faces, license plates, etc.).",
  {
    image_url: z.string().url().describe("URL of the image"),
    objects: z.array(z.string()).describe("Objects to blur (e.g., ['faces', 'license plates'])"),
  },
  async ({ image_url, objects }) => {
    const result = await client.blur(image_url, objects);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Lighting - Adjust lighting
server.tool(
  "lighting",
  "Adjust the lighting in an image. Change the mood and atmosphere.",
  {
    image_url: z.string().url().describe("URL of the image"),
    lighting_style: z.string().describe("Lighting style (bright, warm, cool, dramatic, natural, sunset, morning)"),
  },
  async ({ image_url, lighting_style }) => {
    const result = await client.lighting(image_url, lighting_style);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Window View - Change window views
server.tool(
  "window_view",
  "Change the view through windows in an image. Replace with mountain, beach, city views, etc.",
  {
    image_url: z.string().url().describe("URL of the image"),
    view_type: z.string().describe("Type of view (mountain, beach, city, forest, sunset, ocean, garden)"),
  },
  async ({ image_url, view_type }) => {
    const result = await client.windowView(image_url, view_type);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Clear Sky - Fix cloudy skies
server.tool(
  "clear_sky",
  "Replace cloudy or overcast skies with clear blue skies in exterior photos.",
  {
    image_url: z.string().url().describe("URL of the exterior image"),
  },
  async ({ image_url }) => {
    const result = await client.clearSky(image_url);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Sketch - Sketch to image
server.tool(
  "sketch",
  "Convert architectural sketches or floor plans into photorealistic renders.",
  {
    image_url: z.string().url().describe("URL of the sketch image"),
    style: z.string().optional().describe("Interior style for the render"),
    room_type: z.string().optional().describe("Type of room"),
  },
  async ({ image_url, style, room_type }) => {
    const result = await client.sketch(image_url, style, room_type);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Floor Plan - Floor plan to 3D render
server.tool(
  "floor_plan",
  "Convert a 2D floor plan into a photorealistic 3D interior render.",
  {
    image_url: z.string().url().describe("URL of the floor plan image"),
    style: z.string().optional().describe("Interior style (modern, minimalist, scandinavian, luxury)"),
    room_type: z.string().optional().describe("Type of room to render"),
  },
  async ({ image_url, style, room_type }) => {
    const result = await client.floorPlan(image_url, style, room_type);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Generate - Text to image
server.tool(
  "generate",
  "Generate an interior image from a text description (no reference image needed).",
  {
    prompt: z.string().describe("Detailed description of the interior to generate"),
    style: z.string().optional().describe("Interior style"),
    room_type: z.string().optional().describe("Type of room"),
  },
  async ({ prompt, style, room_type }) => {
    const result = await client.generate(prompt, style, room_type);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Inpaint - Edit with mask
server.tool(
  "inpaint",
  "Make specific modifications to an image using a mask to define the area to edit.",
  {
    image_url: z.string().url().describe("URL of the image"),
    mask_url: z.string().url().describe("URL of the mask image (white = edit, black = keep)"),
    prompt: z.string().describe("What to generate in the masked area"),
  },
  async ({ image_url, mask_url, prompt }) => {
    const result = await client.inpaint(image_url, mask_url, prompt);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Get Prediction - Check status
server.tool(
  "get_prediction",
  "Check the status of a prediction and get the result when complete.",
  {
    request_id: z.string().describe("The request ID returned from a previous operation"),
  },
  async ({ request_id }) => {
    const result = await client.getPrediction(request_id);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// Get Account Info
server.tool(
  "get_account",
  "Get current account information including remaining credits.",
  {},
  async () => {
    const result = await client.getMe();
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

// =============================================================================
// Start the server
// =============================================================================

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Brightshot MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
