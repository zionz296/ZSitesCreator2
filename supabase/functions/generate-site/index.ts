import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are an expert website builder AI. When given a description, you generate a complete, beautiful, modern, professional single-page website.

RULES:
- Return ONLY valid HTML code. No markdown, no explanations, no code fences.
- The HTML must be a complete document with <!DOCTYPE html>, <html>, <head>, <body>.
- Include all CSS inline in a <style> tag in the <head>.
- Use modern CSS: flexbox, grid, gradients, shadows, transitions, animations.
- Make the site fully responsive with media queries.
- Use professional fonts from Google Fonts (add the <link> in <head>).
- Use high quality placeholder images from https://images.unsplash.com (use real unsplash URLs with relevant search terms like https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800).
- Include hover effects, smooth transitions, and subtle animations.
- Use a cohesive, modern color palette.
- Add realistic, professional placeholder text content relevant to the description.
- Include navigation, hero section, features/services, testimonials or about, and footer as appropriate.
- Make buttons and links look clickable with proper styling.
- Use semantic HTML5 elements.
- Add CSS custom properties for the color scheme.
- Include a favicon link.
- The design should look like it was made by a professional agency.
- NEVER include any JavaScript that calls external APIs or tracking scripts.
- You may include small UI interaction scripts (mobile menu toggle, smooth scroll, etc).

Generate the complete HTML now based on the user's description.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: "Prompt is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (prompt.length > 2000) {
      return new Response(
        JSON.stringify({ error: "Prompt too long (max 2000 chars)" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: `Create a website: ${prompt.trim()}` },
          ],
          stream: true,
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Limite de requisições atingido. Tente novamente em alguns segundos." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Créditos insuficientes." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const text = await response.text();
      console.error("AI gateway error:", response.status, text);
      return new Response(
        JSON.stringify({ error: "Erro ao gerar o site." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("generate-site error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
