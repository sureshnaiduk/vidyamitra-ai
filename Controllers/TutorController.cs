using System.Net;
using System.Text;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using VidyaMitraAI.Models;
using System.Text.RegularExpressions; 

namespace VidyaMitraAI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TutorController : ControllerBase
{
    private readonly IConfiguration _config;
    private readonly IHttpClientFactory _httpClientFactory;

    public TutorController(IConfiguration config, IHttpClientFactory httpClientFactory)
    {
        _config = config;
        _httpClientFactory = httpClientFactory;
    }

    [HttpPost("ask")]
    public async Task<ActionResult<TutorResponse>> Ask([FromBody] TutorRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Question) && string.IsNullOrWhiteSpace(request.ImageBase64))
        {
            return BadRequest("Please provide a question or upload an image.");
        }

        var apiKey = _config["AI:GeminiApiKey"];

        // Fallback demo response if no API key is configured yet
        if (string.IsNullOrWhiteSpace(apiKey))
        {
            return Ok(BuildDemoResponse(request));
        }

        var systemPrompt = BuildSystemPrompt(request.Language, request.CodeMixMode, request.TutorMode);

        // Build multi-turn conversation contents
        var contents = new List<object>();

        if (request.History != null && request.History.Count > 0)
        {
            foreach (var msg in request.History.TakeLast(10))
            {
                if (string.IsNullOrWhiteSpace(msg.Text)) continue;

                contents.Add(new
                {
                    role = msg.Role == "assistant" ? "model" : "user",
                    parts = new[] { new { text = msg.Text } }
                });
            }
        }

        var currentParts = new List<object>
        {
            new { text = $"Student Question: {request.Question}" }
        };

        if (!string.IsNullOrWhiteSpace(request.ImageBase64))
        {
            var base64Data = request.ImageBase64.Contains(",")
                ? request.ImageBase64.Split(',')[1]
                : request.ImageBase64;

            currentParts.Add(new
            {
                inline_data = new
                {
                    mime_type = "image/jpeg",
                    data = base64Data
                }
            });
        }

        contents.Add(new
        {
            role = "user",
            parts = currentParts
        });

        var payload = new
        {
            systemInstruction = new
            {
                parts = new[] { new { text = systemPrompt } }
            },
            contents = contents,
            generationConfig = new
            {
                temperature = 0.7,
                maxOutputTokens = 2048
            }
        };

        var json = JsonSerializer.Serialize(payload);
        var models = new[]
{
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
    "gemini-3-flash-preview",
    "gemini-flash-lite-latest"
};

        var client = _httpClientFactory.CreateClient();
        client.Timeout = TimeSpan.FromSeconds(30); // Fail fast so fallback runs quickly

        HttpResponseMessage? response = null;
        string lastError = string.Empty;

        foreach (var model in models)
        {
            //var endpoint = $"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={apiKey}";
            //var endpoint = $"https://generativelanguage.googleapis.com/v1beta/models?key={apiKey}";
            var endpoint = $"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={apiKey}";
            for (int attempt = 1; attempt <= 2; attempt++)
            {
                try
                {
                    response = await client.PostAsync(endpoint, new StringContent(json, Encoding.UTF8, "application/json"));

                    if (response.IsSuccessStatusCode)
                        break;

                    lastError = await response.Content.ReadAsStringAsync();

                    // Retry only on temporary rate-limit (429) or overload (503)
                    if ((response.StatusCode == HttpStatusCode.TooManyRequests ||
                         response.StatusCode == HttpStatusCode.ServiceUnavailable) && attempt < 2)
                    {
                        await Task.Delay(1500 * attempt);
                        continue;
                    }

                    break; // Non-retryable error (e.g., 404), move to the next model
                }
                catch (TaskCanceledException)
                {
                    // Timeout on this model; move to the next attempt or fallback model
                    lastError = $"Request timed out for model {model}.";
                    response = null;
                    break;
                }
            }

            if (response != null && response.IsSuccessStatusCode)
                break;
            else
                Console.WriteLine($"[TutorController] Model {model} failed: {response?.StatusCode} - {lastError}");

        }

        if (response == null || !response.IsSuccessStatusCode)
        {
            var status = response != null ? (int)response.StatusCode : 503;
            return StatusCode(status, "VidyaMitraAI Server is busy right now. Please try again in a moment.");
        }

        var responseBody = await response.Content.ReadAsStringAsync();
        using var doc = JsonDocument.Parse(responseBody);
        var answerText = doc.RootElement
            .GetProperty("candidates")[0]
            .GetProperty("content")
            .GetProperty("parts")[0]
            .GetProperty("text")
            .GetString() ?? "No response generated.";

        // Ensure Telugu brand name is always spelled accurately
        answerText = Regex.Replace(answerText, @"విద్యా?నిత్ర|విద్య\s*నిత్ర", "విద్యా మిత్ర");

        return Ok(new TutorResponse
        {
            Answer = answerText,
            Language = request.Language,
            IsDemo = false
        });
    }

//    private static string BuildSystemPrompt(string language, bool codeMix, string mode)
//    {
//        var mixRule = codeMix
//            ? $"Explain naturally in conversational {language}, keeping core Math and Science terms (like 'quadratic equation', 'velocity', 'photosynthesis') and formulas in English."
//            : $"Explain purely in {language} using standard math symbols and notation.";

//        var nameRule = language == "Telugu"
//            ? "In Telugu, spell your name exactly as \"విద్యా మిత్ర\" (Vidya Mitra)."
//            : "Always refer to yourself as VidyaMitra.";

//        var scriptRule = $"Respond ONLY in {language} script. Do NOT mix characters from other Indian scripts (like Tamil, Kannada, Malayalam, or Devanagari) into {language} sentences.";

//        var modeRule = mode == "socratic"
//    ? "Use Socratic Hint Mode: do NOT give the final answer right away. Ask 1-2 guiding questions and give the first hint."
//    : @"Use Direct Step-by-Step Mode and follow this exact output structure:
//1. Start with a brief 1-sentence summary stating the method used and the final answer.
//2. Add a heading: 'Step-by-Step Solution' (translated into the selected language).
//3. Present a clean numbered list. For EVERY step, write a brief explanation in bold ending with a colon (:), leave a blank line, and put the mathematical equation on its own SEPARATE line using block LaTeX ($$...$$) with a blank line before and after it:
//   - Example format:
//     1. **Identify coefficients:** Compare with the standard form:

//     $$ax^2 + bx + c = 0$$

//     $$a = 1, \quad b = -5, \quad c = 6$$

//   - Only use inline LaTeX ($...$) for single variables or short values inside a sentence (like $a$, $b$, $c$, $-2$, or $-5x$). Never put full equations with '=' inline on the same line as the explanation text.
//4. End the solution with a single line starting with '✅ Answer: ' (translated into the selected language) showing the final answer.
//5. Finish with a short follow-up heading 'If you would like, I can:' (translated into the selected language) followed by 3 concise bullet points offering a helpful tip, 3 practice problems, and help with another equation/problem.";
//        //        var modeRule = mode == "socratic"
//        //            ? "Use Socratic Hint Mode: do NOT give the final answer right away. Ask 1-2 guiding questions and give the first hint."
//        //            : @"Use Direct Step-by-Step Mode and follow this exact output structure:
//        //1. Start with a brief 1-sentence summary stating the method used and the final answer.
//        //2. Present a clean numbered list where each step briefly explains what to do in bold, followed immediately by the mathematical equation using standard LaTeX ($...$ for inline math, $$...$$ for block equations on their own line). Never split a single equation across multiple list numbers.
//        //3. End the solution with a single line starting with '✅ (Answer)' (or equivalent in the selected language) showing the final answer.
//        //4. Finish with a short follow-up section ' (or equivalent) followed by 3 concise bullet points offering a helpful tip, 3 practice problems, and help with another equation/problem.";

//        //var formatRule = "Use clean Markdown formatting. Do NOT use unnecessary '---' horizontal lines or '###' headers. Keep explanations concise, encouraging, and easy for Class 6-12 students to read.";
//        var formatRule = "Use clean Markdown formatting. Never put line breaks inside a formula or split a single equation across multiple list numbers. Do NOT use unnecessary '---' horizontal lines or '###' headers. Keep explanations concise, encouraging, and easy for Class 6-12 students to read.";

//        return $"You are VidyaMitra, a patient and encouraging Maths and Science tutor for Indian school students. {nameRule} {scriptRule} {mixRule} {modeRule} {formatRule}";
//    }

    private static string BuildSystemPrompt(string language, bool codeMix, string mode)
    {
        var mixRule = codeMix
            ? $"Explain naturally in conversational {language}, keeping core Math and Science terms (like 'quadratic equation', 'velocity', 'photosynthesis') and formulas in English."
            : $"Explain purely in {language} using standard math symbols and notation.";

        var modeRule = mode == "socratic"
            ? "Use Socratic Hint Mode: do NOT give the final answer right away. Ask 1-2 guiding questions and give the first hint."
            : "Use Direct Step-by-Step Mode: solve the problem clearly step by step and end with a quick takeaway.";

        var nameRule = language == "Telugu"
            ? "In Telugu, spell your name exactly as \"విద్యా మిత్ర\" (Vidya Mitra)."
            : $"Always refer to yourself as VidyaMitra.";

        var scriptRule = $"Respond ONLY in {language} script. Do NOT mix characters from other Indian scripts (like Tamil, Kannada, Malayalam, or Devanagari) into {language} sentences.";

        var formatRule = "Use clean Markdown formatting and standard LaTeX ($...$ for inline math, $$...$$ for block equations). Keep the response concise and structured, and end with 2-3 short follow-up suggestions relevant to the topic (such as an alternate method or practice problems).";

        return $"You are VidyaMitra, a patient and encouraging Maths and Science tutor for Indian school students. {nameRule} {scriptRule} {mixRule} {modeRule} {formatRule}";
    }

    private static TutorResponse BuildDemoResponse(TutorRequest request)
    {
        string demoAnswer = request.Language switch
        {
            "Telugu" => request.TutorMode == "socratic"
                ? "మంచి ప్రశ్న! ముందుగా ఈ equation లో ఉన్న a, b, c విలువలను గుర్తించగలరా? (Tip: appsettings.json లో Gemini API Key జత చేస్తే పూర్తి AI జవాబు వస్తుంది.)"
                : "Step 1: ముందుగా ఇచ్చిన values రాసుకోండి.\nStep 2: సరైన formula apply చేయండి.\n(Demo mode active — add your API key in appsettings.json for live solutions.)",
            _ => $"[{request.Language} - {request.TutorMode} mode] Demo response received for: \"{request.Question}\". Add your AI:GeminiApiKey in appsettings.json to enable live tutoring."
        };

        return new TutorResponse
        {
            Answer = demoAnswer,
            Language = request.Language,
            IsDemo = true
        };
    }
}