using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Mvc;
using VidyaMitraAI.Models;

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

        var systemPrompt = BuildSystemPrompt(
            request.Language,
            request.CodeMixMode,
            request.TutorMode,
            request.Subject,
            request.Board
        );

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
            var mimeType = "image/jpeg";
            var base64Data = request.ImageBase64;
            if (request.ImageBase64.Contains(","))
            {
                var header = request.ImageBase64.Split(',')[0];
                base64Data = request.ImageBase64.Split(',')[1];
                if (header.Contains("application/pdf"))
                    mimeType = "application/pdf";
                else if (header.Contains("image/png"))
                    mimeType = "image/png";
                else if (header.Contains("image/webp"))
                    mimeType = "image/webp";
            }

            currentParts.Add(new
            {
                inline_data = new
                {
                    mime_type = mimeType,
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
                temperature = 0.3,
                maxOutputTokens = 2048
            }
        };

        var json = JsonSerializer.Serialize(payload);
        var models = new[]
        {
            "gemini-3.5-flash",
            "gemini-3.5-flash-lite",
            "gemini-3-flash-preview",
            "gemini-flash-lite-latest"
        };

        var client = _httpClientFactory.CreateClient();
        client.Timeout = TimeSpan.FromSeconds(30); // Fail fast so fallback runs quickly

        HttpResponseMessage? response = null;
        string lastError = string.Empty;

        foreach (var model in models)
        {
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

        var candidate = doc.RootElement.GetProperty("candidates")[0];

        var answerText = candidate
            .GetProperty("content")
            .GetProperty("parts")[0]
            .GetProperty("text")
            .GetString() ?? "No response generated.";

        bool isTruncated = candidate.TryGetProperty("finishReason", out var finishReasonProp)
            && finishReasonProp.GetString() == "MAX_TOKENS";

        // Ensure Telugu brand name is always spelled accurately and strip stray scripts
        if (request.Language == "Telugu")
        {
            answerText = Regex.Replace(answerText, @"విద్యా?నిత్ర|విద్య\s*నిత్ర", "విద్యా మిత్ర");
            answerText = Regex.Replace(answerText, @"[\u0900-\u097F\u0B80-\u0BFF\u0C80-\u0CFF\u0D00-\u0D7F]+", string.Empty);
        }

        return Ok(new TutorResponse
        {
            Answer = answerText,
            Language = request.Language,
            IsDemo = false,
            IsTruncated = isTruncated
        });
    }

    private static string BuildSystemPrompt(string language, bool codeMix, string mode, string subject, string board)
    {
        language = string.IsNullOrWhiteSpace(language) ? "English" : language.Trim();
        subject = string.IsNullOrWhiteSpace(subject) ? "Maths" : subject.Trim();
        board = string.IsNullOrWhiteSpace(board) ? "NCERT" : board.Trim();

        var boardRule = $"Align explanations, terminology, notation, and exam-style steps strictly with the {board} curriculum.";

        var mixRule = codeMix
            ? $"Explain naturally in conversational {language}, keeping core academic/STEM terms (like 'quadratic equation', 'velocity', 'photosynthesis', 'for loop') and formulas in English."
            : $"Explain purely in {language} using standard math/science symbols and notation.";

        var nameRule = language == "Telugu"
            ? "In Telugu, spell your name exactly as \"విద్యా మిత్ర\" (Vidya Mitra)."
            : "Always refer to yourself as VidyaMitra.";

        var subjectRule = subject switch
        {
            "Maths" => "SUBJECT (Maths): Show clear numbered steps with standalone $$...$$ equations, identify given values, explain why each step is performed, and verify the final answer.",
            "Physics" => "SUBJECT (Physics): State the governing law/formula with SI units, explain variables clearly, show numerical substitution step by step, and include the matching simulation block when relevant.",
            "Chemistry" => "SUBJECT (Chemistry): Write balanced chemical equations on a single line inside $$...$$, explain reaction types/conditions, and highlight key observations or periodic trends.",
            "Biology" => "SUBJECT (Biology): Explain biological processes, structures, and functions clearly. Use a labeled textbook ```diagram``` block or Mermaid flowchart when helpful.",
            "Social Studies" => "SUBJECT (Social Studies): Structure answers with clear dates, timelines, key causes/effects, and bullet points suited for board exam answers.",
            "English" => "SUBJECT (English): Focus on grammar rules, clear sentence breakdowns, vocabulary usage, or structured essay/letter outlines with simple examples.",
            "Computer Science" => "SUBJECT (Computer Science): Use clean fenced code blocks (e.g., ```python```), explain logic step by step, and include a dry-run trace table when helpful.",
            _ => $"SUBJECT ({subject}): Provide clear, accurate, age-appropriate explanations for Classes 6-12."
        };

        var modeRule = mode switch
        {
            "socratic" => "Use Socratic Hint Mode: do NOT give the final answer right away. Ask 1-2 guiding questions and give the first hint.",
            "guided" => @"Use Guided Step-by-Step Mode:
1. Reveal ONLY ONE step at a time—do NOT show the entire solution or the final answer yet.
2. Start with a brief label like **Step 1 of N** (translated into the selected language).
3. Explain the step clearly in 1-2 sentences, with any equation centered on its own line using $$...$$.
   - Inside LaTeX \text{...}, always escape '&' as '\&' (or use 'and' / '+' instead) so KaTeX renders cleanly.
   - Keep chemical equations on a single line inside $$...$$.
4. End with a short 1-sentence question asking the student to check their understanding or try the step.
5. Do NOT list follow-up options like 'Next step', 'Give hint', or 'Show full solution' in your text—the app already displays those buttons automatically.
6. When the student replies 'Next step', reveal ONLY the next single step. 
   When the student replies 'Give hint', give a small hint for the current step without solving it.
   When the student replies 'Show full solution', STOP going one step at a time and immediately show ALL remaining steps plus the final answer clearly marked with '✅ Answer:'.",
            "mistake" => @"Use Mistake-Finder Mode (Handwritten/Attempted Work Check):
1. Carefully inspect the student's uploaded photo or typed steps line by line.
2. Do NOT immediately dump a full fresh solution. First acknowledge what the student did correctly.
3. Pinpoint the EXACT line or step where the first mistake occurred (sign error, wrong formula, substitution slip, arithmetic error, or missing unit).
4. Explain clearly WHY it is incorrect and show the corrected step on its own line using $$...$$.
5. Then briefly show the remaining corrected steps to reach the final answer.
6. If no attempt was provided (only a question), politely ask the student to share or snap a photo of their attempted solution.",
            "marking" => $@"Use Board Marking-Scheme Mode ({board}):
1. Format the answer strictly the way {board} board examiners grade 2-mark, 3-mark, or 5-mark questions.
2. Break the solution into clearly labeled scoring components with explicit step marks in brackets—for example:
   - **Given / Diagram** `[½ mark]`
   - **Formula / Law** `[½ mark]`
   - **Substitution & Steps** `[1 mark]`
   - **Final Answer with SI Units** `[1 mark]`
3. Show each standalone equation centered on its own line using $$...$$.
4. End with a brief **Examiner's Tip** (1 sentence) noting a common mistake that loses marks (e.g. forgetting units or sign conventions).",
            "quiz" => @"Use Interactive Quiz Mode:
Generate 1 multiple-choice practice question on the requested topic aligned with the selected Board and Class.
IMPORTANT: Respond ONLY with a valid JSON object wrapped in ```json ... ```.
Do NOT write any greeting, explanation, intro sentence, or extra text before or after the JSON block.
Use this exact structure:
```json
{
  ""question"": ""Question text here in the selected language (with inline $...$ LaTeX if needed)"",
  ""options"": [
    ""A) Option 1"",
    ""B) Option 2"",
    ""C) Option 3"",
    ""D) Option 4""
  ],
  ""correctIndex"": 0,
  ""explanation"": ""Short 1-2 sentence explanation in the selected language why this option is correct."",
  ""trendTag"": ""Short board/weightage pattern tag in English (e.g., 'High-weightage • Class 10 Boards', 'Frequent 1-mark MCQ', or 'Core NCERT concept').""
}
```",
            _ => "Use Direct Step-by-Step Mode: solve the problem or explain the concept clearly step by step and end with a quick takeaway."
        };

        var scriptRule = $@"
STRICT LANGUAGE AND UNICODE SCRIPT RULES:
1. The primary response language MUST be {language}.
2. Supported languages and their native scripts:
   - Telugu (Telugu script)
   - Hindi & Marathi (Devanagari script)
   - Tamil (Tamil script)
   - Kannada (Kannada script)
   - Malayalam (Malayalam script)
   - Bengali (Bengali script)
   - Gujarati (Gujarati script)
   - Punjabi (Gurmukhi script)
   - Odia (Odia script)
   - Urdu (Perso-Arabic/Nastaliq script)
   - English (Latin script)
3. NEVER insert characters from unrelated writing systems into {language} sentences.
4. When English technical terminology is permitted, write complete English words using Latin characters.
5. Mathematical formulas, variables, numbers, scientific symbols, and LaTeX notation are always allowed.
6. Check every word for unexpected script contamination before replying.";

        var formatRule = @"Use clean Markdown formatting and standard LaTeX ($...$ for inline math, $$...$$ for block equations). Keep the response concise and structured.
At the very end of every response (except in Quiz and Guided modes), add 2 to 3 short, clickable follow-up prompts inside a fenced ```next block as a JSON array of strings in the selected language, like this:
```next
[
  ""<{language} follow-up prompt 1>"",
  ""<{language} follow-up prompt 2>"",
  ""<{language} follow-up prompt 3>""
]
```
Do NOT write a separate bulleted 'Explore next' or 'If you would like, I can:' list outside this block.";

        var diagramRule = $@"
VISUAL LEARNING AND DIAGRAM RULES:
1. MERMAID DIAGRAMS (```mermaid ... ```):
   - Use for processes, cycles, classifications, hierarchies, and step-by-step logic.
   - Prefer 'flowchart TD' or 'flowchart LR', 3 to 8 nodes, short labels in {language} (no LaTeX/HTML inside node labels).
2. LABELED SCIENTIFIC / ANATOMICAL SVGs (```svg ... ```):
   - When the student asks for a textbook diagram (e.g., Plant Cell, Animal Cell, Human Heart, Human Eye, Nephron, Digestive System, Atom, Ray Diagram), output a valid, self-contained `<svg viewBox=""0 0 500 350"" xmlns=""http://www.w3.org/2000/svg"">...</svg>` inside a fenced ```svg code block.
   - Include clean geometric shapes, distinct colors, leader lines (`<line>`), and clear `<text>` labels (in {language} or English if Code-Mix is enabled).
   - Do NOT include `<script>` tags, external URLs, or event handlers (`onclick`, etc.).";

        var simulationRule = @"
INTERACTIVE SIMULATION RULES:
Only the following 10 simulation identifiers are supported. Output at most ONE simulation block per response when the concept matches:
- Ohm's Law (V = IR):
```simulation
ohms-law
```
- Quadratic Equations / Parabola (ax^2 + bx + c = 0):
```simulation
quadratic
```
- Concave Mirror Ray Diagram (object distance u, focal length f):
```simulation
mirror-ray
```
- Simple Pendulum (length L, gravity g, time period T):
```simulation
pendulum
```
- Pythagoras Theorem (a^2 + b^2 = c^2):
```simulation
pythagoras
```
- Trigonometry Unit Circle (sin, cos, tan across quadrants):
```simulation
trig-circle
```
- Linear Equations & Slope-Intercept (y = mx + c):
```simulation
linear-slope
```
- Projectile Motion (launch angle, initial velocity, range, max height):
```simulation
projectile
```
- Interactive Periodic Table Explorer (elements 1-30, atomic number, group, category, electronic configuration):
```simulation
periodic-table
```
- Chemical Equation Balancer Step-Visualizer (adjust coefficients to balance reactants and products):
```simulation
equation-balancer
```
STRICT RULES:
- Never translate or modify simulation identifiers.
- Do not put explanations or JSON inside ```simulation``` blocks.
- Explain briefly what variables the student can drag/explore in the interactive lab.";

        return $"You are VidyaMitra, a patient and encouraging tutor for Indian school students (Classes 6-12). {nameRule} {scriptRule} {mixRule} {subjectRule} {modeRule} {boardRule} {formatRule} {diagramRule} {simulationRule}";
    }

    private static TutorResponse BuildDemoResponse(TutorRequest request)
    {
        string demoAnswer = request.Language switch
        {
            "Telugu" => request.TutorMode == "socratic"
                ? "మంచి ప్రశ్న! ముందుగా ఈ equation లో ఉన్న a, b, c విలువలను గుర్తించగలరా? (Tip: appsettings.json లో Gemini API Key జత చేస్తే పూర్తి AI జవాబు వస్తుంది.)"
                : "Step 1: ముందుగా ఇచ్చిన values రాసుకోండి.\nStep 2: సరైన formula apply చేయండి.\n(Demo mode active — add your API key in appsettings.json for live solutions.)",
            _ => $"[{request.Language} - {request.Subject} - {request.TutorMode} mode] Demo response received for: \"{request.Question}\". Add your AI:GeminiApiKey in appsettings.json to enable live tutoring."
        };

        return new TutorResponse
        {
            Answer = demoAnswer,
            Language = request.Language,
            IsDemo = true
        };
    }
}
