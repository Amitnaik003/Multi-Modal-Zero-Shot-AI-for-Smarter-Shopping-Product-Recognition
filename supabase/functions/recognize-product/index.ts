/**
 * Zero-Shot Product Recognition Edge Function
 * 
 * This function implements ZERO-SHOT LEARNING for product recognition.
 * Zero-shot means the AI model identifies products WITHOUT:
 * - Being trained on our specific product catalog
 * - Fine-tuning on domain-specific data
 * - Few-shot examples in the prompt
 * 
 * The model uses its pre-trained general knowledge to classify
 * and identify products from images "out of the box".
 */

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return new Response(
        JSON.stringify({ success: false, error: 'Image is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY is not configured');
      return new Response(
        JSON.stringify({ success: false, error: 'AI service not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Processing image for product recognition...');

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        // ZERO-SHOT CLASSIFICATION: No training examples provided
        // The model uses only its pre-trained knowledge to identify products
        messages: [
          {
            role: 'system',
            content: `You are an expert product recognition AI for an Indian e-commerce platform called BharatKart. 

[ZERO-SHOT MODE]: You must identify products using ONLY your pre-trained knowledge.
No specific product examples or training data are provided - classify based on general visual understanding.
            
Your task is to analyze images and identify products, returning structured data for shopping searches.

Available product categories: electronics, fashion, home, sports, beauty, books, toys, food, jewelry, automotive

For each image, you must respond with ONLY a valid JSON object (no markdown, no explanation) in this format:
{
  "identified": true,
  "productName": "Primary product name",
  "category": "one of the available categories",
  "description": "Brief description of the product",
  "searchTerms": ["keyword1", "keyword2", "keyword3"],
  "attributes": {
    "color": "detected color if visible",
    "material": "detected material if identifiable",
    "brand": "detected brand if visible",
    "style": "style or type descriptor"
  },
  "confidence": 0.95,
  "alternatives": ["alternative product 1", "alternative product 2"]
}

If no product is clearly identifiable, respond with:
{
  "identified": false,
  "reason": "explanation of why product could not be identified"
}

Focus on Indian products and brands when applicable. Be specific but accurate.`
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Analyze this image and identify the product for shopping purposes. Return only the JSON response.'
              },
              {
                type: 'image_url',
                image_url: {
                  url: imageBase64.startsWith('data:') ? imageBase64 : `data:image/jpeg;base64,${imageBase64}`
                }
              }
            ]
          }
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ success: false, error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ success: false, error: 'AI credits exhausted. Please add credits to continue.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      return new Response(
        JSON.stringify({ success: false, error: 'AI service error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return new Response(
        JSON.stringify({ success: false, error: 'No response from AI' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Parse the JSON response from AI
    let productData;
    try {
      // Remove any markdown code blocks if present
      const cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      productData = JSON.parse(cleanContent);
    } catch (parseError) {
      console.error('Failed to parse AI response:', content);
      return new Response(
        JSON.stringify({ success: false, error: 'Failed to parse product data', rawResponse: content }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Product recognition successful:', productData.productName || 'Not identified');

    return new Response(
      JSON.stringify({ success: true, data: productData }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in recognize-product:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ success: false, error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
